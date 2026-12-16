import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Byte-range capable stream for the hero loop.
 * Cloudflare Workers static assets answer Range with 200 (whole file);
 * iOS Safari needs 206 to stream progressively. The file is read from the
 * Worker bundle's public dir (copied alongside at build time via
 * `public/hero-hq.mp4`) — wait, public assets are NOT in the Worker bundle.
 * So: the canonical bytes live in `public/hero-hq.mp4` for local dev, and
 * this handler is only correct when the file is ALSO present server-side.
 * OpenNext copies `public/` into `.open-next/assets` only. Therefore this
 * handler reads from the assets binding via fetch to itself is impossible.
 *
 * Pragmatic approach used here: stream from the ASSETS binding when running
 * on Workers (env.ASSETS.fetch), slicing the Range ourselves. That keeps a
 * single source of truth (public/hero-hq.mp4 -> assets) and adds true 206s.
 */
export const runtime = "nodejs";

const VIDEO_PATH = "/hero-hq.mp4";

export async function GET(req: Request) {
  const env = (globalThis as any).env as
    | { ASSETS?: { fetch: (r: Request) => Promise<Response> } }
    | undefined;
  const range = req.headers.get("range");

  // Fetch the full asset through the Workers static-assets binding.
  let full: ArrayBuffer;
  let total: number;
  if (env?.ASSETS) {
    const assetRes = await env.ASSETS.fetch(new Request(new URL(VIDEO_PATH, req.url)));
    if (!assetRes.ok) return new Response("not found", { status: 404 });
    full = await assetRes.arrayBuffer();
    total = full.byteLength;
  } else {
    // Local dev (next dev): read from public/.
    const { readFile } = await import("node:fs/promises");
    const buf = await readFile(join(process.cwd(), "public", "hero-hq.mp4"));
    full = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
    total = full.byteLength;
  }

  const headers = new Headers({
    "Content-Type": "video/mp4",
    "Cache-Control": "public,max-age=31536000,immutable",
    "Accept-Ranges": "bytes",
  });

  if (!range) {
    headers.set("Content-Length", String(total));
    return new Response(full, { headers });
  }

  const m = range.match(/bytes=(\d*)-(\d*)/);
  if (!m) return new Response("bad range", { status: 416 });
  const start = m[1] ? parseInt(m[1], 10) : 0;
  const end = m[2] ? parseInt(m[2], 10) : total - 1;
  if (isNaN(start) || isNaN(end) || start > end || start >= total) {
    headers.set("Content-Range", `bytes */${total}`);
    return new Response(null, { status: 416, headers });
  }
  const slice = full.slice(start, end + 1);
  headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
  headers.set("Content-Length", String(slice.byteLength));
  return new Response(slice, { status: 206, headers });
}

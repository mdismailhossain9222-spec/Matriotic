import { execSync } from 'child_process';
import fs from 'fs';

// Generate Tailwind CSS with content scanning
const cmd = `npx tailwindcss -i src/app/globals.css -o src/app/tailwind-generated.css --content "./src/**/*.{js,ts,jsx,tsx,mdx}"`;
try {
  execSync(cmd, { stdio: 'inherit', env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=32768' } });
  console.log('Tailwind CSS generated successfully');
} catch (e) {
  console.error('Failed to generate Tailwind CSS:', e.message);
  process.exit(1);
}

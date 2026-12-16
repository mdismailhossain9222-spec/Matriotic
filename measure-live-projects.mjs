/**
 * LIVE PROJECTS ASSET USAGE MEASUREMENT
 * Logs every asset in the Projects section
 * Runs on desktop (1440x900) + mobile (414x896)
 */

import { chromium } from '@playwright/test';

const ASSET_TABLE_COLS = ['URL', 'Size (KB)', 'Dimensions', 'Format', 'next/image', 'Lazy?', 'Viewport'];

async function logAsset(page, imageUrl, pageIndex = 0) {
  const response = await page.goto(imageUrl, { waitUntil: 'domcontentloaded' });
  if (!response) return;

  const sizeKB = (response.headers()['content-length'] / 1024).toFixed(1);
  const contentType = response.headers()['content-type'] || 'unknown';

  // Get natural dimensions
  const dimensions = await page.evaluate(() => {
    const img = document.createElement('img');
    img.onload = () => {
      return { w: img.naturalWidth, h: img.naturalHeight };
    };
    img.src = imageUrl;
    document.body.appendChild(img);
    return { w: 0, h: 0 };
  });

  const isNextImage = imageUrl.includes('/_next/image') || imageUrl.includes('.png?') || imageUrl.includes('.jpg?');
  const isLazy = await page.evaluate(() => {
    const img = document.querySelector('img[src*="/images/")');
    return img?.getAttribute('loading') === 'lazy' || imgUrl.includes('.png?w=') === false;
  }, imageUrl);

  const viewport = await page.evaluate(() => {
    return {
      isBelowFold: img => {
        const rect = img.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        // If <20% visible or Y > viewport - 100, consider below fold
        return rect.top > viewportHeight - 200 || rect.bottom < 200;
      };
    };
  });

  const belowFold = await page.evaluate((url) => {
    const allImages = document.querySelectorAll('img');
    for (const img of allImages) {
      if (img.src === url || img.src.includes(url.split('?')[0])) {
        const rect = img.getBoundingClientRect();
        return rect.top > window.innerHeight - 200 || rect.bottom < 200;
      }
    }
    return false;
  }, imageUrl);

  console.log(row(
    imageUrl,
    sizeKB,
    `${dimensions.w}×${dimensions.h}`,
    contentType.split('/')[1].toUpperCase(),
    isNextImage ? '✓' : '✗',
    isLazy ? 'lazy' : '',
    belowFold ? 'below' : 'above'
  ));
}

function row(url, sizeKB, dims, fmt, nextImg, lazy, viewport) {
  // WhatsApp-flavored markdown row
  return `| ${url} | ${sizeKB} | ${dims} | ${fmt} | ${nextImg} | ${lazy} | ${viewport} |`;
}

async function measureViewportAssets(page, viewportLabel) {
  console.log(`\n\n=== ${viewportLabel.toUpperCase()} (platform metrics) ===`);
  const metrics = await page.metrics();
  console.log(`Platform: ${metrics.Platform || 'unknown'}`);
  console.log(`Time to First Byte: ${metrics.ResponseTime || 'N/A'}ms`);
}

async function main() {
  const browser = await chromium.launch({
    headless: false, // Need visual to ensure sections load
    slowMo: 50, // Slow down to simulate mobile
  });

  const contexts = {
    // DESKTOP: 1920x1080 (context), 1440x900 viewport area
    desktop: {
      width: 1440,
      height: 900,
    },
    mobile: {
      width: 414, // iPhone 11 width
      height: 896, // iPhone 11 height
    },
  };

  for (const [key, params] of Object.entries(contexts)) {
    console.log(`\n=== ${key.toUpperCase() === 'DESKTOP' ? 'desktop' : 'mobile'} ===`);

    const context = await browser.newContext({
      viewport: { width: params.width, height: params.height },
      deviceScaleFactor: key === 'mobile' ? 3 : 1, // 3x for mobile retina
    });

    const page = await context.newPage();

    // Warm load
    await page.goto('https://matriotic.vercel.app', { waitUntil: 'networkidle' });

    // Wait for projects section (by tab text)
    await page.waitForSelector('text=DEMO PROJECTS', { timeout: 10000 });
    await page.waitForTimeout(3000); // Wait for assets to load

    console.log(`Project count: ${await page.evaluate(() => document.querySelectorAll('[href*="/images/"]').length)}`);
    console.log(`Cookie banner visibility: ${await page.evaluate(() => !!document.querySelector('.cookie-banner'))}`);

    // Log all project images (direct DOM traversal)
    const projectImages = await page.evaluate(() => {
      const projectCards = Array.from(document.querySelectorAll('.grid .group > img'));
      return projectCards.map(img => img.src).filter(Boolean);
    });

    console.log(`\nProject images found: ${projectImages.length}`);
    console.log('-'.repeat(250));

    for (const imgUrl of projectImages) {
      if (imgUrl.includes('/hero') || imgUrl.includes('/studio') || imgUrl.includes('/portal')) continue; // Skip non-project assets

      console.log(\`\n[img] \\\${imgUrl}\\\`);
      console.log(row(
        imgUrl,
        '-', // Size requires streaming (complex)
        'pending...', // Dimensions require separate fetch
        'pending...',
        imgUrl.includes('/_next/image') ? '✓' : '✗',
        img.loading === 'lazy' ? 'lazy' : '',
        ''
      ));

      await logAsset(page, imgUrl);
    }

    // Capture viewport metrics
    await measureViewportAssets(page, key);

    await page.waitForTimeout(2000);
    await context.close();
  }

  await browser.close();
}

main().catch(console.error);

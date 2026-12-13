const https = require('https');

function scanWebsite(url, callback) {
  const parsed = new URL(url);
  const options = {
    hostname: parsed.hostname,
    path: parsed.pathname + parsed.search,
    method: 'GET',
    timeout: 5000
  };

  const req = https.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      const html = data;

      // Extract title
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : 'N/A';

      // Extract meta description
      const descMatch = html.match(/<meta name="description" content="([^"]+)"/i);
      const description = descMatch ? descMatch[1].trim() : 'N/A';

      // Extract h1
      const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
      const h1 = h1Match ? h1Match[1].trim() : '';

      // Check for framework clues
      const framework = html.includes('nextjs') ? 'Next.js' :
                       html.includes('react') ? 'React' :
                       html.includes('wordpress') ? 'WordPress' :
                       html.includes('shopify') ? 'Shopify' :
                       html.includes('vue') ? 'Vue' : 'Unknown';

      callback(null, { title, description, h1, framework });
    });
  });

  req.on('error', (e) => callback(e, null));
  req.on('timeout', () => { req.destroy(); callback(new Error('Timeout'), null); });
  req.end();
}

const urls = [
  'https://mujeebtw.com/',
  'https://germanoil.bd/',
  'https://sabrbysimran.com/'
];

urls.forEach(url => {
  console.log(`\n=== Scanning: ${url} ===`);
  https.request(new URL(url), (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      const html = data;
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : 'N/A';
      const descMatch = html.match(/<meta name="description" content="([^"]+)"/i);
      const description = descMatch ? descMatch[1].trim() : 'N/A';
      const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
      const h1 = h1Match ? h1Match[1].trim() : '';
      const framework = html.includes('nextjs') ? 'Next.js' :
                       html.includes('react') ? 'React' :
                       html.includes('wordpress') ? 'WordPress' :
                       html.includes('shopify') ? 'Shopify' :
                       html.includes('vue') ? 'Vue' : 'Unknown';
      console.log('Title:', title);
      console.log('Description:', description);
      console.log('Heading/Tagline:', h1);
      console.log('Framework:', framework);
    });
  }).end();
});
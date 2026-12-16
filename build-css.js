const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');
const fs = require('fs');
const path = require('path');

async function buildCSS() {
  const input = fs.readFileSync('src/app/globals.css', 'utf8');
  
  const result = await postcss([tailwindcss()])
    .process(input, {
      from: 'src/app/globals.css',
      to: 'src/app/tailwind.css'
    });
  
  fs.writeFileSync('src/app/tailwind.css', result.css);
  console.log('CSS built successfully, size:', result.css.length);
}

buildCSS().catch(console.error);

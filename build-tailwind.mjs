import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import fs from 'fs';
import path from 'path';

async function buildCSS() {
  const input = fs.readFileSync('src/app/globals.css', 'utf8');
  
  const result = await postcss([tailwindcss({
    content: [
      "./src/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
    ]
  })])
    .process(input, {
      from: 'src/app/globals.css',
      to: 'src/app/tailwind-generated.css'
    });
  
  fs.writeFileSync('src/app/tailwind-generated.css', result.css);
  console.log('Tailwind CSS built successfully, size:', result.css.length);
}

buildCSS().catch(console.error);

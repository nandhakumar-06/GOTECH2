/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = 'C:/GOTECH/gotech-store/src/lib/data.ts';
let data = fs.readFileSync(path, 'utf8');

data = data.replace(/image: '\/iphone\.png'/g, (match, offset, str) => {
  const line = str.substring(Math.max(0, offset - 150), offset + 20);
  if (line.toLowerCase().includes('fold') || line.toLowerCase().includes('razr') || line.toLowerCase().includes('open')) return "image: '/foldable.png'";
  if (line.toLowerCase().includes('pixel')) return "image: '/pixel.png'";
  if (line.toLowerCase().includes('galaxy s') || line.toLowerCase().includes('galaxy a')) return "image: '/galaxy.png'";
  return match;
});

data = data.replace(/image: '\/macbook\.png'/g, (match, offset, str) => {
  const line = str.substring(Math.max(0, offset - 150), offset + 20);
  if (line.toLowerCase().includes('loq') || line.toLowerCase().includes('alienware') || line.toLowerCase().includes('legion') || line.toLowerCase().includes('zephyrus') || line.toLowerCase().includes('blade') || line.toLowerCase().includes('omen')) return "image: '/gaming_laptop.png'";
  return match;
});

fs.writeFileSync(path, data);
console.log('Update complete.');

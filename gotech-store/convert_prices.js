/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'lib', 'data.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Replace price: <num> with price: Math.round(<num> * 83)
content = content.replace(/price:\s*(\d+)/g, (match, p1) => {
  const newPrice = Math.round(parseInt(p1, 10) * 83);
  return `price: ${newPrice}`;
});

fs.writeFileSync(filePath, content, 'utf8');
console.log('Prices converted to INR successfully.');

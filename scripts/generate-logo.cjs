// Regenerates the favicon (SVG + PNG) from the Elirbea brand mark.
// Run with: npm run logo
const fs = require('fs');
const sharp = require('sharp');

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="256" height="256">
  <rect width="40" height="40" rx="8" fill="#fbfaf7"/>
  <g transform="translate(4 4) scale(0.8)">
    <path d="M3 13V3h10M27 3h10v10M3 27v10h10M27 37h10V27" fill="none" stroke="#10372a" stroke-width="3.4"/>
    <rect x="9" y="24" width="4.5" height="8" rx="0.8" fill="#2f7a55"/>
    <rect x="15.5" y="17" width="4.5" height="15" rx="0.8" fill="#2f7a55"/>
    <rect x="22" y="10" width="4.5" height="22" rx="0.8" fill="#b8741f"/>
    <rect x="28.5" y="20" width="4.5" height="12" rx="0.8" fill="#2f7a55"/>
  </g>
</svg>
`;

fs.writeFileSync('public/favicon.svg', faviconSvg, 'utf8');

sharp(Buffer.from(faviconSvg))
  .resize(192, 192)
  .png()
  .toFile('public/favicon.png')
  .then(() => console.log('Favicon generated.'))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

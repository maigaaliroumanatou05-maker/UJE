const fs = require('fs');
const path = require('path');

const srcLogo = 'C:\\Users\\kinga\\.gemini\\antigravity-ide\\brain\\b577dec5-838f-40c9-abf6-31d834a04e4b\\media__1787322221158.png';
const destLogo = path.join(__dirname, 'public', 'logo.png');

const srcBg = 'C:\\Users\\kinga\\.gemini\\antigravity-ide\\brain\\b577dec5-838f-40c9-abf6-31d834a04e4b\\hero_banner_logistics_1787321641014.png';
const destBg = path.join(__dirname, 'public', 'hero-bg.png');

try {
  fs.copyFileSync(srcLogo, destLogo);
  console.log('Logo copied successfully!');
  fs.copyFileSync(srcBg, destBg);
  console.log('Background copied successfully!');
} catch (err) {
  console.error('Error copying files:', err);
}

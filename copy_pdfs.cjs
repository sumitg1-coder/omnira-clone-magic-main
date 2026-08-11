const fs = require('fs');
const path = require('path');

const src1 = 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\media__1786283394752.pdf';
const dest1 = path.join(__dirname, 'public', 'projects', 'genesis-classes.pdf');

const src2 = 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\media__1786283395349.pdf';
const dest2 = path.join(__dirname, 'public', 'projects', 'nature-farm.pdf');

try {
  fs.copyFileSync(src1, dest1);
  console.log('Copied first PDF');
  
  fs.copyFileSync(src2, dest2);
  console.log('Copied second PDF');
} catch (e) {
  console.error('Error copying PDFs:', e);
}

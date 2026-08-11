const fs = require('fs');
const path = require('path');

const files = [
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\media__1786283394752.pdf',
    dest: path.join(__dirname, 'public', 'projects', 'genesis-classes.pdf')
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\genesis_cover_1786284030052.png',
    dest: path.join(__dirname, 'public', 'projects', 'genesis-classes.png')
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\media__1786283395349.pdf',
    dest: path.join(__dirname, 'public', 'projects', 'nature-farm.pdf')
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\nature_farm_cover_1786284043416.png',
    dest: path.join(__dirname, 'public', 'projects', 'nature-farm.png')
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\4eff38fd-d64a-4fcb-a847-d069c8eed417\\media__1786369723561.pdf',
    dest: path.join(__dirname, 'public', 'projects', 'meiosis-publications.pdf')
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\4eff38fd-d64a-4fcb-a847-d069c8eed417\\meiosis_cover_1786370953995.png',
    dest: path.join(__dirname, 'public', 'projects', 'meiosis-publications.png')
  }
];

files.forEach(file => {
  try {
    const dir = path.dirname(file.dest);
    if (!fs.existsSync(dir)){
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.copyFileSync(file.src, file.dest);
    console.log(`Successfully copied: ${path.basename(file.dest)}`);
  } catch (e) {
    console.error(`Error copying ${path.basename(file.dest)}:`, e);
  }
});


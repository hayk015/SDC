const fs = require('fs');
const path = 'd:/projects/SDC/src/data/blogData.ts';
let code = fs.readFileSync(path, 'utf8');

const imageMap = {
  'Ananthika': '/src/images/ananthika-c.jpg',
  'Harish Raja R': '/src/images/harish-raja-r.jpg',
  'Bhuvanesh': '/src/images/bhuvanesh-a.jpg',
  'Dharshini': '/src/images/dharshini-s.jpg',
  'Vijayaganth': '/src/images/vijayaganth-kathiresan.jpg',
  'Adhi Dev': '/src/images/adhidev-s.jpg',
  'Lathikka': '/src/images/lathikka-ma.jpg',
  'Keerthana': '/src/images/keerthana-venkatachalam.jpg',
  'Aakash': '/src/images/aakash-balasubramani.jpg',
  'Janani': '/src/images/janani-sree.jpg'
};

for (const [author, imageUrl] of Object.entries(imageMap)) {
  const authorRegex = new RegExp(`author: '${author}',\\s*date:`, 'g');
  code = code.replace(authorRegex, `author: '${author}',\n    imageUrl: '${imageUrl}',\n    date:`);
}

fs.writeFileSync(path, code);
console.log('Updated images successfully!');

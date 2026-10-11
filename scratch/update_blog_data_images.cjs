const fs = require('fs');
const path = 'd:/projects/SDC/src/data/blogData.ts';
let code = fs.readFileSync(path, 'utf8');

const newImageMap = {
  'Ananthika': 'ananthika-blog.jpg',
  'Harish Raja R': 'harish-blog.jpg',
  'Bhuvanesh': 'bhuvanesh-blog.jpg',
  'Dharshini': 'dharshini-blog.jpg',
  'Vijayaganth': 'vijayaganth-blog.jpg',
  'Adhi Dev': 'adhidev-blog.jpg',
  'Lathikka': 'lathikka-blog.jpg',
  'Keerthana': 'keerthana-blog.jpg',
  'Aakash': 'aakash-blog.jpg',
  'Janani': 'janani-blog.jpg'
};

const oldImageMap = {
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

for (const [author, newImage] of Object.entries(newImageMap)) {
  const oldImage = oldImageMap[author];
  code = code.replace(`imageUrl: '${oldImage}'`, `imageUrl: '/src/images/${newImage}'`);
}

fs.writeFileSync(path, code);
console.log('Updated blogData.ts with new images');

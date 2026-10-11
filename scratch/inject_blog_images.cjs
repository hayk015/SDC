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

for (const [author, newImage] of Object.entries(newImageMap)) {
  const searchStr = `    author: '${author}',\n    date: 'Oct 2026',\n    readTime:`;
  const regex = new RegExp(`(    author: '${author}',\\s*date: 'Oct 2026',\\s*readTime: '[^']+',)`, 'g');
  
  code = code.replace(regex, `$1\n    imageUrl: '/src/images/${newImage}',`);
}

fs.writeFileSync(path, code);
console.log('Injected image URLs into blogData.ts');

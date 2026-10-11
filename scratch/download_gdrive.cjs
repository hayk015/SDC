const https = require('https');
const fs = require('fs');

const blogs = [
  { name: 'ananthika-blog', url: 'https://drive.google.com/drive/folders/1Cq-Ne5_rIlGqh3aCF1HdTJ2qmMxe6Eoa', type: 'folder' },
  { name: 'harish-blog', url: '1pxGDrj6LPQFfmNIPe5uUnBzCuZEt9Grm', type: 'file' },
  { name: 'bhuvanesh-blog', url: 'https://drive.google.com/drive/folders/1cdD2ojJb7IOI2yrdyhIqzV1zTzb07ClL', type: 'folder' },
  { name: 'dharshini-blog', url: '1Qw3_-rMftSm3DCgA8D9JPJi1Z6Y7KLJq', type: 'file' },
  { name: 'vijayaganth-blog', url: '1JaejH3pHnhfGoNDLDtnBJ46lFPHvVtUW', type: 'file' },
  { name: 'adhidev-blog', url: '1kj0Djv2inZu9VPOx6aGVCa-7uPy7IWht', type: 'file' },
  { name: 'lathikka-blog', url: 'https://drive.google.com/drive/folders/1Ms9MOlmcY5yAiD3EZ9E_0pmL5hVJYQb0', type: 'folder' },
  { name: 'keerthana-blog', url: 'https://drive.google.com/drive/folders/1ghLV-9RhwnOGMATg_cSlRM19p0c2iJ0A', type: 'folder' },
  { name: 'aakash-blog', url: 'https://drive.google.com/drive/folders/1zErEEUv5EtrcNu4XVEmuGFZheDzH35t7', type: 'folder' },
  { name: 'janani-blog', url: '1l_GLpreKES16rp_9qZKfprKSPngHr6SO', type: 'file' }
];

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function downloadFile(id, name) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(`d:/projects/SDC/src/images/${name}.jpg`);
    https.get(`https://drive.google.com/uc?export=download&id=${id}`, (res) => {
      if (res.statusCode === 302 || res.statusCode === 303) {
        https.get(res.headers.location, (res2) => {
          res2.pipe(file);
          file.on('finish', () => { file.close(); resolve(); });
        });
      } else {
        res.pipe(file);
        file.on('finish', () => { file.close(); resolve(); });
      }
    }).on('error', reject);
  });
}

async function run() {
  for (const blog of blogs) {
    let fileId = blog.url;
    
    if (blog.type === 'folder') {
      try {
        const html = await fetchHTML(blog.url);
        const folderId = blog.url.split('/').pop().split('?')[0];
        const regex = /"([a-zA-Z0-9_-]{33})"/g;
        let matches = [...html.matchAll(regex)];
        let ids = Array.from(new Set(matches.map(m => m[1]))).filter(id => id !== folderId);
        
        if (ids.length > 0) {
          // Assume the first valid ID is the image (usually the largest file or only file)
          fileId = ids[0];
          console.log(`Found ID ${fileId} for folder ${blog.name}`);
        } else {
          console.log(`No file IDs found in folder ${blog.name}`);
          continue;
        }
      } catch (e) {
        console.error(`Failed to parse folder ${blog.name}`, e);
        continue;
      }
    }
    
    console.log(`Downloading image for ${blog.name}...`);
    try {
      await downloadFile(fileId, blog.name);
      console.log(`Saved ${blog.name}.jpg`);
    } catch (e) {
      console.error(`Failed to download ${blog.name}`, e);
    }
  }
}

run();

const fs = require('fs');
const html = fs.readFileSync('scratch/gdrive_folder.html', 'utf8');

// Match 33-character Google Drive IDs inside quotes
const regex = /"([a-zA-Z0-9_-]{33})"/g;
let matches = [...html.matchAll(regex)];
let ids = matches.map(m => m[1]);

// Filter out the folder ID itself which we know
const folderId = '1Cq-Ne5_rIlGqh3aCF1HdTJ2qmMxe6Eoa';
ids = Array.from(new Set(ids)).filter(id => id !== folderId);
console.log(ids);

const fs = require('fs');
const path = require('path');

const blogDataPath = path.join(__dirname, 'src/data/blogData.ts');
let content = fs.readFileSync(blogDataPath, 'utf8');

// Remove the imageModules block completely
content = content.replace(
    /\/\/ Static image mapper for Next\.js[\s\S]*?\}\n\} else \{\n  \/\/ Client side fallback for known images or just assume \/images\/ path\n\}/,
    ""
);

fs.writeFileSync(blogDataPath, content);
console.log('Cleaned up blogData.ts');

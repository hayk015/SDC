const fs = require('fs');
const path = 'd:/projects/SDC/src/data/blogData.ts';
let code = fs.readFileSync(path, 'utf8');

const injection = `const imageModules = import.meta.glob<string>('../images/*.jpg', {
  eager: true,
  import: 'default',
});

export function getBlogImage(filename) {
  if (!filename) return undefined;
  const base = filename.split('/').pop();
  return imageModules[\`../images/\${base}\`];
}

`;

code = code.replace('export const SDC_BLOGS: BlogPost[] = [', injection + 'export const SDC_BLOGS: BlogPost[] = [');
fs.writeFileSync(path, code);
console.log('Added glob loader');

const fs = require('fs');
const path = require('path');

const teamDataPath = path.join(__dirname, 'src/data/teamData.ts');
const imagesDir = path.join(__dirname, 'public/images');
let content = fs.readFileSync(teamDataPath, 'utf8');

// Get all local jpgs
const localImages = fs.readdirSync(imagesDir)
  .filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg'))
  .map(f => f.replace(/\.jpeg$/, '').replace(/\.jpg$/, ''));

// Remove the import.meta.glob block
content = content.replace(
    /const imageModules = import\.meta\.glob[\s\S]*?\)\n/g,
    ""
);

// Replace getMemberAvatar
content = content.replace(
    /export function getMemberAvatar[\s\S]*?return local \|\| fallbackUrl \|\| ''\n\}/,
    `
const localImageSlugs = new Set(${JSON.stringify(localImages)});

export function getMemberAvatar(slug: string, fallbackUrl?: string): string {
  if (localImageSlugs.has(slug)) {
    return \`/images/\${slug}.jpg\`;
  }
  return fallbackUrl || '';
}`
);

fs.writeFileSync(teamDataPath, content);
console.log('Fixed teamData.ts');

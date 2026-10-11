import fs from 'fs';

let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');
const startIdx = content.indexOf('function getGradientColor');
if (startIdx !== -1) {
    const endStr = `export function StudentDeveloperCellHero`;
    const endIdx = content.indexOf(endStr);
    content = content.substring(0, startIdx) + content.substring(endIdx);
    fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);
}
console.log('Removed getGradientColor!');

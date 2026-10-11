import fs from 'fs';
let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');

content = content.replace(/interface Target \{\r?\n\s+x: number\r?\n\s+y: number\r?\n\s+ratioX: number \/\/ 0 to 1 across text width for color gradient\r?\n\}/, 
`interface Target {
  x: number
  y: number
  ratioX: number
  r: number
  g: number
  b: number
}`);

fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);
console.log('Fixed Target!');

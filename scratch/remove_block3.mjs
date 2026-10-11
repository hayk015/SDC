import fs from 'fs';

let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');

const old_block3 = content.substring(content.indexOf('      // 3. Render Master Artwork with Pure White Background (Student Developer Cell Neon Launch)'), content.indexOf('      // 4. Live Shimmering Diamond Particles & Interactive Stardust'));

if (old_block3.length > 10) {
    content = content.replace(old_block3, '      // 3. Render Master Artwork Removed - Only forming "Student Developer Cell" with particles\n\n');
    fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);
    console.log('Removed block 3 successfully.');
} else {
    console.log('Could not find block 3.');
}

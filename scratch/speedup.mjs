import fs from 'fs';

let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');

// 1. Change particle count
content = content.replace(
  'const particleCount = Math.min(targets.length, width < 600 ? 1800 : 4200)',
  'const particleCount = Math.min(targets.length, width < 600 ? 1500 : 3200)'
);

// 2. Change timings
content = content.replace(
  `      if (elapsed < 1800) {
        phase = 'rocket'
        progress = elapsed / 1800
      } else if (elapsed < 2400) {
        phase = 'scatter'
        progress = (elapsed - 1800) / 600
      } else if (elapsed < 3900) {
        phase = 'gather'
        progress = (elapsed - 2400) / 1500
      } else {`,
  `      if (elapsed < 1200) {
        phase = 'rocket'
        progress = elapsed / 1200
      } else if (elapsed < 1600) {
        phase = 'scatter'
        progress = (elapsed - 1200) / 400
      } else if (elapsed < 2600) {
        phase = 'gather'
        progress = (elapsed - 1600) / 1000
      } else {`
);

// 3. Change physics
content = content.replace(
  `        p.vx += dx * 0.014
        p.vy += dy * 0.014

        p.vx *= 0.86
        p.vy *= 0.86`,
  `        p.vx += dx * 0.025
        p.vy += dy * 0.025

        p.vx *= 0.84
        p.vy *= 0.84`
);

// 4. Change revealProgress
content = content.replace(
  'const revealProgress = Math.min(1, Math.max(0, (elapsed - 1700) / 600))',
  'const revealProgress = Math.min(1, Math.max(0, (elapsed - 1100) / 500))'
);

fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);

let splashContent = fs.readFileSync('src/components/ui/PageIntroSplash.tsx', 'utf-8');
splashContent = splashContent.replace(
  '}, 4800)',
  '}, 3400)'
);
fs.writeFileSync('src/components/ui/PageIntroSplash.tsx', splashContent);

console.log('Made animations faster!');

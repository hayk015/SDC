import fs from 'fs';

let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');

// 1. Add shuffle to targets
const oldRatioLoop = `        targets.forEach((t) => {
          t.ratioX = Math.max(0, Math.min(1, (t.x - minX) / spanX))
        })`;

const newRatioLoop = `        targets.forEach((t) => {
          t.ratioX = Math.max(0, Math.min(1, (t.x - minX) / spanX))
        })
        
        // Shuffle targets so capping particleCount distributes evenly across text
        for (let i = targets.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [targets[i], targets[j]] = [targets[j], targets[i]];
        }`;

content = content.replace(oldRatioLoop, newRatioLoop);

// 2. Adjust particle count back slightly up so it's dense enough
content = content.replace(
  'const particleCount = Math.min(targets.length, width < 600 ? 1500 : 3200)',
  'const particleCount = Math.min(targets.length, width < 600 ? 1800 : 3800)'
);

// 3. Adjust gap slightly so it naturally generates fewer particles
content = content.replace(
  'const gap = width < 600 ? 4 : 3',
  'const gap = width < 600 ? 4 : 4'
);

// 4. Slightly slow down gather phase so they don't pop instantly
content = content.replace(
  `      if (elapsed < 1200) {
        phase = 'rocket'
        progress = elapsed / 1200
      } else if (elapsed < 1600) {
        phase = 'scatter'
        progress = (elapsed - 1200) / 400
      } else if (elapsed < 2600) {
        phase = 'gather'
        progress = (elapsed - 1600) / 1000
      } else {`,
  `      if (elapsed < 1200) {
        phase = 'rocket'
        progress = elapsed / 1200
      } else if (elapsed < 1600) {
        phase = 'scatter'
        progress = (elapsed - 1200) / 400
      } else if (elapsed < 2800) {
        phase = 'gather'
        progress = (elapsed - 1600) / 1200
      } else {`
);

// 5. Adjust physics slightly back to be smoother
content = content.replace(
  `        p.vx += dx * 0.025
        p.vy += dy * 0.025

        p.vx *= 0.84
        p.vy *= 0.84`,
  `        p.vx += dx * 0.018
        p.vy += dy * 0.018

        p.vx *= 0.85
        p.vy *= 0.85`
);

fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);
console.log('Fixed particle distribution and timing');

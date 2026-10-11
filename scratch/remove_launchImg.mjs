import fs from 'fs';

let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');

// Remove import
content = content.replace("import neonLaunchWhite from '../../images/student-developer-cell-neon-launch-white.png'\n", "");

// Remove launchImg code
const launchImgCode = `    const launchImg = new Image()
    launchImg.src = neonLaunchWhite
    let imgLoaded = false
    launchImg.onload = () => {
      imgLoaded = true
    }

`;
content = content.replace(launchImgCode, "");

fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);
console.log('Removed launchImg and neonLaunchWhite import');

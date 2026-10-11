const fs = require('fs');
const path = 'd:/projects/SDC/src/components/ui/StudentDeveloperCellHero.tsx';
let code = fs.readFileSync(path, 'utf8');

// Replace imports
code = code.replace(
  "import neonRocketImg from '../../images/neon-launch-rocket.png'",
  "import neonRocketImg from '../../images/neon-launch-rocket.png'\nimport targetImageSrc from '../../images/student-developer-cell-neon-launch-white.png'"
);

// Replace useEffect to load both images
const oldUseEffect = `    const rocketImg = new Image()
    rocketImg.src = neonRocketImg
    let rocketLoaded = false
    rocketImg.onload = () => {
      rocketLoaded = true
    }`;

const newUseEffect = `    const rocketImg = new Image()
    rocketImg.src = neonRocketImg
    let rocketLoaded = false
    rocketImg.onload = () => { rocketLoaded = true }

    const targetImg = new Image()
    targetImg.src = targetImageSrc
    let targetLoaded = false
    targetImg.onload = () => {
      targetLoaded = true
      resize()
    }`;
code = code.replace(oldUseEffect, newUseEffect);

const oldCreateTextTargets = `    function createTextTargets() {
      const textCanvas = document.createElement('canvas')
      const textCtx = textCanvas.getContext('2d', { willReadFrequently: true })
      if (!textCtx) return

      textCanvas.width = width
      textCanvas.height = heightPx

      // Font size calibrated for "Student Developer Cell"
      let fontSize = Math.min(width * 0.08, Math.min(heightPx * 0.22, 112))
      if (width < 768) fontSize = Math.min(width * 0.082, 58)
      if (width < 480) fontSize = Math.min(width * 0.088, 38)

      textCtx.clearRect(0, 0, width, heightPx)
      textCtx.fillStyle = '#000000'
      textCtx.textAlign = 'center'
      textCtx.textBaseline = 'middle'
      textCtx.font = \`800 \${fontSize}px "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif\`

      let lines = ['Student Developer Cell']
      if (textCtx.measureText('Student Developer Cell').width > width * 0.88) {
        lines = ['Student Developer', 'Cell']
      }

      const lineHeight = fontSize * 1.08
      const startY = heightPx * 0.58 - ((lines.length - 1) * lineHeight) / 2

      lines.forEach((line, index) => {
        textCtx.fillText(line, width / 2, startY + index * lineHeight)
      })

      const image = textCtx.getImageData(0, 0, width, heightPx)
      targets = []

      // Dense sampling for solid, legible text formation
      const gap = width < 600 ? 3 : 2
      let minX = width
      let maxX = 0

      for (let y = 0; y < heightPx; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4
          if (image.data[index + 3] > 90) {`;

const newCreateImageTargets = `    function createTextTargets() {
      if (!targetLoaded) return;
      const textCanvas = document.createElement('canvas')
      const textCtx = textCanvas.getContext('2d', { willReadFrequently: true })
      if (!textCtx) return

      textCanvas.width = width
      textCanvas.height = heightPx
      textCtx.clearRect(0, 0, width, heightPx)
      
      // Calculate scaling to fit image in canvas
      const padding = width < 768 ? 20 : 60;
      const scale = Math.min(
        (width - padding * 2) / targetImg.width,
        (heightPx - padding * 2) / targetImg.height
      );
      
      const drawWidth = targetImg.width * scale;
      const drawHeight = targetImg.height * scale;
      const drawX = (width - drawWidth) / 2;
      const drawY = (heightPx - drawHeight) / 2;
      
      textCtx.drawImage(targetImg, drawX, drawY, drawWidth, drawHeight);

      const image = textCtx.getImageData(0, 0, width, heightPx)
      targets = []

      const gap = width < 600 ? 5 : 4
      let minX = width
      let maxX = 0

      for (let y = 0; y < heightPx; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4
          const r = image.data[index]
          const g = image.data[index + 1]
          const b = image.data[index + 2]
          const a = image.data[index + 3]
          
          // non-white and non-transparent pixels
          if (a > 90 && (r < 240 || g < 240 || b < 240)) {`;

code = code.replace(oldCreateTextTargets, newCreateImageTargets);
fs.writeFileSync(path, code);
console.log('Update complete');

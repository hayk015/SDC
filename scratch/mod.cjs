const fs = require('fs');

let content = fs.readFileSync('src/components/ui/StudentDeveloperCellHero.tsx', 'utf-8');

const target_int_old = `interface Target {
  x: number
  y: number
  ratioX: number // 0 to 1 across text width for color gradient
}`;
const target_int_new = `interface Target {
  x: number
  y: number
  ratioX: number
  r: number
  g: number
  b: number
}`;
content = content.replace(target_int_old, target_int_new);

const img_loaded_old = `    launchImg.onload = () => {
      imgLoaded = true
    }`;
const img_loaded_new = `    launchImg.onload = () => {
      imgLoaded = true
      if (width > 0 && heightPx > 0) {
        createTextTargets()
      }
    }`;
content = content.replace(img_loaded_old, img_loaded_new);

const old_create = content.substring(content.indexOf('    function createTextTargets() {'), content.indexOf('    // Rocket curved trajectory landing precisely at apex'));

const create_text_targets_new = `    function createTextTargets() {
      if (!imgLoaded || !launchImg.naturalWidth) return

      const textCanvas = document.createElement('canvas')
      const textCtx = textCanvas.getContext('2d')
      if (!textCtx) return

      textCanvas.width = width
      textCanvas.height = heightPx

      // We draw the image instead of text to sample its pixels
      const imgAspect = launchImg.naturalWidth / launchImg.naturalHeight
      const canvasAspect = width / heightPx
      let drawW = width
      let drawH = heightPx
      let drawX = 0
      let drawY = 0

      if (canvasAspect > imgAspect) {
        drawW = heightPx * imgAspect
        drawX = (width - drawW) / 2
      } else {
        drawH = width / imgAspect
        drawY = (heightPx - drawH) / 2
      }
      
      // Scale down slightly so particles have breathing room
      const scale = 0.85
      const finalW = drawW * scale
      const finalH = drawH * scale
      const finalX = drawX + (drawW - finalW) / 2
      const finalY = drawY + (drawH - finalH) / 2

      textCtx.clearRect(0, 0, width, heightPx)
      textCtx.drawImage(launchImg, finalX, finalY, finalW, finalH)

      const image = textCtx.getImageData(0, 0, width, heightPx)
      targets = []

      // Sampling density
      const gap = width < 600 ? 5 : 4
      let minX = width
      let maxX = 0

      for (let y = 0; y < heightPx; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4
          const alpha = image.data[index + 3]
          if (alpha > 50) {
            const r = image.data[index]
            const g = image.data[index + 1]
            const b = image.data[index + 2]
            targets.push({ x, y, ratioX: 0, r, g, b })
            if (x < minX) minX = x
            if (x > maxX) maxX = x
          }
        }
      }

      // Compute horizontal ratio (optional if we need it later)
      const spanX = Math.max(1, maxX - minX)
      targets.forEach((t) => {
        t.ratioX = Math.max(0, Math.min(1, (t.x - minX) / spanX))
      })
      
      // Shuffle targets to pick random ones if we exceed max count
      for (let i = targets.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = targets[i];
        targets[i] = targets[j];
        targets[j] = temp;
      }

      const MAX_PARTICLES = width < 600 ? 3000 : 8000
      if (targets.length > MAX_PARTICLES) {
        targets.length = MAX_PARTICLES
      }

      particles = []
      const particleCount = targets.length

      for (let i = 0; i < particleCount; i++) {
        const target = targets[i]
        const r = target.r
        const g = target.g
        const b = target.b
        
        const baseColor = \`rgba(\${r},\${g},\${b},0.9)\`
        const highlightColor = \`rgba(\${Math.min(255, r + 50)},\${Math.min(255, g + 50)},\${Math.min(255, b + 50)},1)\`
        
        const isDiamond = Math.random() < 0.12

        // Initial scatter starts from rocket trajectory path
        const initAngle = Math.random() * Math.PI * 2
        const initDist = 40 + Math.random() * 180

        particles.push({
          x: width / 2 + Math.cos(initAngle) * initDist,
          y: heightPx * 0.55 + Math.sin(initAngle) * initDist,
          tx: target.x,
          ty: target.y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          size: isDiamond ? 1.8 + Math.random() * 1.6 : 0.9 + Math.random() * 1.5,
          baseColor,
          highlightColor,
          isDiamond,
          phase: Math.random() * Math.PI * 2,
          shimmerSpeed: 0.003 + Math.random() * 0.005,
        })
      }
    }
`;

content = content.replace(old_create, create_text_targets_new);

const old_block3 = content.substring(content.indexOf('      // 3. Render Master Artwork with Pure White Background (Student Developer Cell Neon Launch)'), content.indexOf('      // 4. Live Shimmering Diamond Particles & Interactive Stardust'));

content = content.replace(old_block3, '      // 3. Render Master Artwork Removed - Particles form the image natively\n\n');

fs.writeFileSync('src/components/ui/StudentDeveloperCellHero.tsx', content);
console.log('Done!');

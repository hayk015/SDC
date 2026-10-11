const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'page-components', 'EventDetailPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add imports
const importsToAdd = `
import ChromaGrid from '../components/ui/ChromaGrid';
import Masonry from '../components/ui/Masonry';
`;

content = content.replace(
  "import { EventImageEffect, EventEffectType } from '../components/events/EventImageEffect'",
  "import { EventImageEffect, EventEffectType } from '../components/events/EventImageEffect'\n" + importsToAdd
);

// 2. Add view toggle state
content = content.replace(
  "const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)",
  "const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)\n  const [galleryView, setGalleryView] = useState<'grid' | 'masonry' | 'chroma'>('masonry')"
);

// 3. Replace the grid header to include the toggle
const oldHeader = `                <div className="flex items-center gap-2 border-b-2 border-ink/10 pb-4">
                  <Maximize2 size={18} className="text-peri" />
                  <h3 className="font-display text-xl font-black uppercase text-ink">
                    Event Gallery
                  </h3>
                </div>`;

const newHeader = `                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full border-b-2 border-ink/10 pb-4">
                  <div className="flex items-center gap-2">
                    <Maximize2 size={18} className="text-peri" />
                    <h3 className="font-display text-xl font-black uppercase text-ink">
                      Event Gallery
                    </h3>
                  </div>
                  <div className="flex bg-ink/10 p-1 rounded-xl">
                    <button onClick={() => setGalleryView('masonry')} className={clsx("px-3 py-1.5 rounded-lg text-xs font-bold pixel transition-all", galleryView === 'masonry' ? "bg-white shadow text-ink" : "text-ink/60 hover:text-ink")}>Masonry</button>
                    <button onClick={() => setGalleryView('chroma')} className={clsx("px-3 py-1.5 rounded-lg text-xs font-bold pixel transition-all", galleryView === 'chroma' ? "bg-white shadow text-ink" : "text-ink/60 hover:text-ink")}>Chroma</button>
                    <button onClick={() => setGalleryView('grid')} className={clsx("px-3 py-1.5 rounded-lg text-xs font-bold pixel transition-all", galleryView === 'grid' ? "bg-white shadow text-ink" : "text-ink/60 hover:text-ink")}>Grid</button>
                  </div>
                </div>`;

// Wait, the header in EventDetailPage doesn't have border-b-2. Let's look at the exact match from earlier:
/*
                <div className="flex items-center gap-2">
                  <Maximize2 size={18} className="text-peri" />
                  <h3 className="font-display text-xl font-black uppercase text-ink">
                    Event Gallery
                  </h3>
                </div>
*/
// We'll replace using regex to be safe.
content = content.replace(
  /<div className="flex items-center gap-2">\s*<Maximize2 size=\{18\} className="text-peri" \/>\s*<h3 className="font-display text-xl font-black uppercase text-ink">\s*Event Gallery\s*<\/h3>\s*<\/div>/g,
  `<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center gap-2">
                    <Maximize2 size={18} className="text-peri" />
                    <h3 className="font-display text-xl font-black uppercase text-ink">
                      Event Gallery
                    </h3>
                  </div>
                  <div className="flex bg-ink/10 p-1 rounded-xl">
                    <button onClick={() => setGalleryView('masonry')} className={clsx("px-3 py-1.5 rounded-lg text-xs font-bold pixel transition-all", galleryView === 'masonry' ? "bg-white shadow border-2 border-ink text-ink" : "text-ink/60 hover:text-ink")}>Masonry</button>
                    <button onClick={() => setGalleryView('chroma')} className={clsx("px-3 py-1.5 rounded-lg text-xs font-bold pixel transition-all", galleryView === 'chroma' ? "bg-white shadow border-2 border-ink text-ink" : "text-ink/60 hover:text-ink")}>Chroma</button>
                    <button onClick={() => setGalleryView('grid')} className={clsx("px-3 py-1.5 rounded-lg text-xs font-bold pixel transition-all", galleryView === 'grid' ? "bg-white shadow border-2 border-ink text-ink" : "text-ink/60 hover:text-ink")}>Grid</button>
                  </div>
                </div>`
);


// 4. Replace the grid content based on view
const gridPattern = /<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">[\s\S]*?<\/EventImageEffect>[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/;
const newGrid = `{galleryView === 'masonry' && (
                <div className="w-full relative bg-cream rounded-2xl overflow-hidden border-2 border-ink mt-6" style={{ minHeight: '600px' }}>
                  <Masonry
                    items={photos.map((photo, i) => ({
                      id: i.toString(),
                      img: photo,
                      height: 250 + (i % 4) * 100 + (i % 2) * 50
                    }))}
                    ease="power3.out"
                    duration={0.6}
                    stagger={0.05}
                    animateFrom="bottom"
                    scaleOnHover
                    hoverScale={0.95}
                    blurToFocus
                    colorShiftOnHover={false}
                  />
                </div>
              )}

              {galleryView === 'chroma' && (
                <div className="w-full mt-6 bg-ink/90 rounded-2xl p-4 md:p-8 border-2 border-ink overflow-hidden">
                  <ChromaGrid
                    items={photos.map((photo, i) => ({
                      image: photo,
                      title: event.shortTitle,
                      subtitle: \`Photo #\${i + 1}\`,
                      accent: '#ffd23f'
                    }))}
                    reveal="spotlight"
                    columns={3}
                    minCardWidth={180}
                    gap={12}
                    radius={260}
                    aspectRatio="3 / 2"
                    cardRadius={22}
                    showInfo
                    frame={false}
                    softness={0.6}
                    damping={0.45}
                    fadeOut={0.6}
                    grayscale={1}
                    dim={0.12}
                    glow={0.5}
                    borderGlow={1}
                  />
                </div>
              )}

              {galleryView === 'grid' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
                  {photos.map((photo, i) => (
                    <EventImageEffect
                      key={i}
                      type={getEffectTypeForEvent(event.id)}
                      imageSrc={photo}
                      alt={\`\${event.title} - Photo #\${i + 1}\`}
                      aspectRatio="4/3"
                      badgeLabel={\`#0\${i + 1}\`}
                      onClick={() => setLightboxIndex(i)}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 pointer-events-none">
                        <span className="pixel text-[9px] text-cream">
                          PHOTO #\${i + 1}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-cream backdrop-blur-md">
                          <Maximize2 size={14} />
                        </span>
                      </div>
                    </EventImageEffect>
                  ))}
                </div>
              )}
            </section>`;

// Replace carefully. We know the grid is inside <section>
content = content.replace(
  /<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">[\s\S]*?<\/EventImageEffect>\s*\}\)\}\s*<\/div>\s*<\/section>/,
  newGrid
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Done!');

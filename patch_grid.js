const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'page-components', 'EventDetailPage.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const startIndex = content.indexOf('<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">');
const endIndex = content.indexOf('</section>', startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const oldBlock = content.substring(startIndex, endIndex);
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
            `;
  content = content.replace(oldBlock, newGrid);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Done grid replacement!');
}

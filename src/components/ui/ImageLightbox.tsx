"use client";
import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'

interface ImageLightboxProps {
  photos: string[]
  currentIndex: number
  isOpen: boolean
  onClose: () => void
  onNavigate: (index: number) => void
  title?: string
}

/**
 * React Bits style ImageLightbox:
 * High-res full screen modal viewer with keyboard navigation, zoom,
 * thumbnail preview strip, and sleek glass backdrop.
 */
export function ImageLightbox({
  photos,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  title = 'Event Photo',
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length)
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'auto'
    }
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate])

  if (!isOpen || photos.length === 0) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/90 p-4 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="flex w-full max-w-6xl items-center justify-between border-b border-white/10 pb-4 pt-2 text-cream"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="pixel text-[10px] text-lime">SDC CIT ARCHIVE</span>
          <span className="hidden font-mono text-xs text-white/50 sm:inline">{'//'}</span>
          <h4 className="font-display text-sm font-black uppercase text-cream truncate max-w-md">
            {title}
          </h4>
          <span className="rounded-full border border-lime/40 bg-lime/10 px-2.5 py-0.5 font-mono text-xs font-bold text-lime">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={photos[currentIndex]}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors"
            title="Open original"
          >
            <Maximize2 size={16} />
          </a>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-pink/40 bg-pink text-ink shadow-[2px_2px_0px_#fff] hover:scale-105 transition-all"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div
        className="relative flex flex-1 w-full max-w-5xl items-center justify-center py-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Previous Button */}
        {photos.length > 1 && (
          <button
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photo"
            className="absolute left-2 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-cream text-ink shadow-hard hover:bg-lime hover:scale-110 active:scale-95 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* High-Res Image with Glow */}
        <div className="relative max-h-[72vh] max-w-full overflow-hidden rounded-3xl border-[3px] border-ink bg-black shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <img
            key={currentIndex}
            src={photos[currentIndex]}
            alt={`${title} - #${currentIndex + 1}`}
            className="max-h-[72vh] w-auto object-contain select-none animate-scale-in"
          />
        </div>

        {/* Next Button */}
        {photos.length > 1 && (
          <button
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            aria-label="Next photo"
            className="absolute right-2 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-cream text-ink shadow-hard hover:bg-lime hover:scale-110 active:scale-95 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {photos.length > 1 && (
        <div
          className="flex max-w-4xl gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-black/60 p-2 backdrop-blur-md"
          onClick={(e) => e.stopPropagation()}
        >
          {photos.map((p, i) => (
            <button
              key={i}
              onClick={() => onNavigate(i)}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === currentIndex
                  ? 'border-lime ring-2 ring-lime/40 scale-105'
                  : 'border-white/20 opacity-50 hover:opacity-100'
              }`}
            >
              <img src={p} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
export default ImageLightbox

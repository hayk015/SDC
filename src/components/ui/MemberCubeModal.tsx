"use client";
import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { TeamMember, getMemberProjects, isFacultyMember } from '../../data/teamData'
import { PixelHeart, PixelSpark } from './PixelArt'
import { X, ChevronLeft, ChevronRight, ExternalLink, FolderGit2, User, Share2, Compass } from 'lucide-react'

interface MemberCubeModalProps {
  member: TeamMember | null
  onClose: () => void
}

export function MemberCubeModal({ member, onClose }: MemberCubeModalProps) {
  const [currentFace, setCurrentFace] = useState<0 | 1 | 2>(0)
  const [imgError, setImgError] = useState(false)
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragAngle, setDragAngle] = useState({ x: -5, y: 0 })
  const [isHoveringOptions, setIsHoveringOptions] = useState(false)
  const [isManualMode, setIsManualMode] = useState(false)

  const viewportRef = useRef<HTMLDivElement | null>(null)
  const dragStartRef = useRef<{ x: number; y: number; startAngleY: number; startAngleX: number }>({
    x: 0,
    y: 0,
    startAngleY: 0,
    startAngleX: -5,
  })

  const isFaculty = member ? isFacultyMember(member) : false
  const maxFaces = isFaculty ? 2 : 3

  // Reset face and states when member changes
  useEffect(() => {
    setCurrentFace(0)
    setImgError(false)
    setMouseTilt({ x: 0, y: 0 })
    setDragAngle({ x: -5, y: 0 })
    setIsHoveringOptions(false)
    setIsManualMode(false)
  }, [member])

  // Lock body scroll while modal is open
  useEffect(() => {
    if (member) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [member])

  // Manual face selection: locks the cube to chosen face so mouse movement doesn't override it
  const handleSelectFaceManual = useCallback((face: 0 | 1 | 2) => {
    setCurrentFace(face)
    setMouseTilt({ x: 0, y: 0 })
    setIsManualMode(true) // Permanently lock face while browsing with options
  }, [])

  // Close on Escape key and rotate with arrow keys
  useEffect(() => {
    if (!member) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        const next = ((currentFace + 1) % maxFaces) as 0 | 1 | 2
        handleSelectFaceManual(next)
      }
      if (e.key === 'ArrowLeft') {
        const prev = ((currentFace - 1 + maxFaces) % maxFaces) as 0 | 1 | 2
        handleSelectFaceManual(prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [member, onClose, maxFaces, currentFace, handleSelectFaceManual])

  // Track mouse movement to move the cube and change face in respective direction
  // ONLY active directly over the 3D viewport, completely disabled when using options/buttons
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isDragging || isHoveringOptions) return

      // If hovering over any buttons, links, or controls inside the face: FREEZE movement!
      const target = e.target as HTMLElement
      if (target.closest('button, a, input, [data-options-panel="true"]')) {
        // Just return to FREEZE the cube in its current tilted position
        // Do NOT reset to {0,0}, otherwise the link moves out from under the cursor!
        return
      }

      const rect = viewportRef.current?.getBoundingClientRect()
      if (!rect) return

      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      // Normalized coordinates: -1 (far left/top) to +1 (far right/bottom)
      const relX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width * 0.75)))
      const relY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height * 0.75)))

      // Dynamic 3D tilt: cube tilts towards mouse position
      const tiltY = relX * 20
      const tiltX = -relY * 16
      setMouseTilt({ x: tiltX, y: tiltY })

      // Change face when mouse moves in respective direction ONLY if user hasn't locked via options
      if (!isManualMode) {
        if (relX > 0.35) {
          setCurrentFace(1)
        } else if (relX < -0.35 && !isFaculty) {
          setCurrentFace(2)
        } else if (Math.abs(relX) < 0.22) {
          setCurrentFace(0)
        }
      }
    },
    [isDragging, isHoveringOptions, isFaculty, isManualMode]
  )

  const handleMouseLeave = useCallback(() => {
    if (!isDragging) {
      setMouseTilt({ x: 0, y: 0 })
    }
  }, [isDragging])

  // Drag-to-rotate support on the viewport only
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only drag when clicking viewport/cube area, not interactive links/buttons
    if ((e.target as HTMLElement).closest('button, a, input, [data-options-panel="true"]')) return
    setIsDragging(true)
    setIsManualMode(false) // Dragging resets manual lock so user can freely interact

    const baseAngleY = currentFace === 0 ? 0 : currentFace === 1 ? -90 : 90
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startAngleY: baseAngleY,
      startAngleX: -5,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y

    const newAngleY = dragStartRef.current.startAngleY + dx * 0.5
    const newAngleX = Math.max(-30, Math.min(30, dragStartRef.current.startAngleX - dy * 0.4))
    setDragAngle({ x: newAngleX, y: newAngleY })
  }

  const handlePointerUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    // Snap to nearest face based on current drag angle
    const normAngle = ((((dragAngle.y % 360) + 360) % 360) + 360) % 360
    if (normAngle >= 45 && normAngle < 135 && !isFaculty) {
      setCurrentFace(2) // Left (Projects)
    } else if (normAngle >= 225 && normAngle < 315) {
      setCurrentFace(1) // Right (Socials)
    } else {
      setCurrentFace(0) // Front (Profile)
    }
    setDragAngle({ x: -5, y: 0 })
  }

  if (!member || typeof document === 'undefined') return null

  const projects = getMemberProjects(member)

  // Calculate composite 3D rotation:
  const baseAngleY = currentFace === 0 ? 0 : currentFace === 1 ? -90 : 90
  const effectiveTiltX = isHoveringOptions ? 0 : mouseTilt.x
  const effectiveTiltY = isHoveringOptions ? 0 : mouseTilt.y
  const finalRotY = isDragging ? dragAngle.y : baseAngleY + effectiveTiltY
  const finalRotX = isDragging ? dragAngle.x : -5 + effectiveTiltX

  const cubeRotation = `rotateX(${finalRotX}deg) rotateY(${finalRotY}deg)`

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} Showcase Cube`}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8 bg-ink/80 backdrop-blur-md overflow-y-auto animate-fade-in select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative flex flex-col items-center my-auto w-full max-w-md py-6 sm:py-8">
        {/* Top Bar with Member ID and Close */}
        <div className="w-full flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2">
            <span className="pixel text-[11px] text-lime bg-ink px-3 py-1 rounded-full border-2 border-lime shadow-hard flex items-center gap-1.5">
              <Compass size={13} className="animate-spin-slow text-lime" />
              <span>3D CUBE INSPECTOR</span>
            </span>
            <span className="pixel text-[9px] text-cream hidden sm:inline">
              {member.id}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-pink text-ink shadow-hard transition-transform active:scale-95 hover:-translate-y-0.5"
            aria-label="Close cube inspector"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Dynamic Interactive Hint Pill */}
        <div className="mb-3 px-3 py-1 rounded-full border border-lime/40 bg-ink/90 text-lime font-mono text-[9px] font-bold flex items-center gap-1.5 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse" />
          <span>MOVE MOUSE OVER CUBE TO ROTATE • OPTIONS REMAIN STABLE</span>
        </div>

        {/* Perspective Viewport with 3D Mouse Following & Drag Support */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="perspective-1200 w-full flex items-center justify-center min-h-[450px] py-4 cursor-grab active:cursor-grabbing"
        >
          <div
            className={clsx(
              'preserve-3d relative',
              isDragging ? 'transition-none' : 'transition-transform duration-300 ease-out'
            )}
            style={{
              width: '300px',
              height: '410px',
              transform: cubeRotation,
            }}
          >
            {/* FACE 1: FRONT (Photo & Identity) */}
            <div
              className={clsx(
                'absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all',
                currentFace === 0 ? 'ring-3 ring-lime shadow-[0_0_20px_rgba(207,255,94,0.4)]' : ''
              )}
              style={{
                transform: 'translateZ(150px)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full">
                    {member.id}
                  </span>
                  <span className="rounded-full border border-ink bg-lime px-2 py-0.5 text-[9px] font-extrabold uppercase text-ink">
                    FACE 1/{maxFaces} • PROFILE
                  </span>
                </div>

                {/* Avatar / Photo framed in authentic 4:5 portrait proportions */}
                <div className="mt-3 relative aspect-[4/5] h-44 w-36 mx-auto overflow-hidden rounded-[20px] border-2 border-ink bg-sky/30 shadow-hard-soft">
                  {!imgError && member.avatar ? (
                    <img
                      src={member.avatar}
                      alt={member.name}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover pointer-events-none"
                      style={{ objectPosition: 'center 20%' }}
                    />
                  ) : (
                    <div className="blob-indigo flex h-full w-full items-center justify-center p-4">
                      <PixelHeart cell="8px" on="#FFB5F8" off="#1714B0" />
                    </div>
                  )}
                  <span className="absolute bottom-2 right-2 rounded-full border border-ink bg-cream px-2 py-0.5 text-[8.5px] font-black uppercase text-ink shadow-[2px_2px_0_#000] max-w-[120px] truncate">
                    {member.division}
                  </span>
                </div>

                {/* Name & Role centered */}
                <div className="mt-3 text-center">
                  <h3 className="font-display text-lg sm:text-xl font-black uppercase leading-tight tracking-tight text-ink">
                    {member.name}
                  </h3>
                  <div className="mt-1.5 flex justify-center items-center gap-2">
                    <span className="rounded-full border border-ink bg-pink/40 px-2.5 py-0.5 text-xs font-bold text-ink">
                      {member.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-inkSoft">
                    {member.program}
                  </p>
                </div>
              </div>

              {/* Face Hint */}
              <div className="border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold">
                <span>{isFaculty ? 'Move right for Advisory →' : 'Move mouse to rotate faces'}</span>
                <PixelSpark cell="3px" color="#6663FD" />
              </div>
            </div>

            {/* FACE 2: RIGHT (Socials & Connect / Faculty Advisory) */}
            <div
              className={clsx(
                'absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all',
                currentFace === 1 ? 'ring-3 ring-pink shadow-[0_0_20px_rgba(254,152,244,0.4)]' : ''
              )}
              style={{
                transform: 'rotateY(90deg) translateZ(150px)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full">
                    {isFaculty ? 'FACULTY' : 'SDC CIT'}
                  </span>
                  <span className="rounded-full border border-ink bg-pink px-2 py-0.5 text-[9px] font-extrabold uppercase text-ink">
                    FACE 2/{maxFaces} • {isFaculty ? 'ADVISORY' : 'SOCIALS'}
                  </span>
                </div>

                <div className="mt-3">
                  <span className="pixel text-[9px] text-peri">
                    {isFaculty ? 'STAFF ADVISOR' : 'GET IN TOUCH'}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-black uppercase tracking-tight text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold text-inkSoft">
                    {isFaculty ? 'Affiliation' : 'Division'}: <span className="text-peri uppercase">{member.division}</span>
                  </p>
                </div>

                {/* Social Channels / Profile Links */}
                <div className="mt-4 space-y-2.5">
                  {member.socials.map((s) => {
                    const isLinkedIn = s.label.toLowerCase().includes('linkedin')
                    const isInsta = s.label.toLowerCase().includes('instagram')
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={clsx(
                          'flex items-center justify-between rounded-[18px] border-2 border-ink p-3 card-hover shadow-hard-soft transition-transform',
                          isLinkedIn ? 'bg-[#DFF1FF]' : isInsta ? 'bg-[#FFE6FB]' : 'bg-lime/30'
                        )}
                        onPointerDown={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-cream">
                            {isLinkedIn ? (
                              <svg className="h-3.5 w-3.5 text-ink" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                              </svg>
                            ) : (
                              <Share2 size={14} />
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-black uppercase text-ink">{s.label}</p>
                            <p className="text-[10px] text-inkSoft truncate max-w-[170px]">
                              {s.href.replace(/^https?:\/\/(www\.)?/, '')}
                            </p>
                          </div>
                        </div>
                        <ExternalLink size={13} className="text-ink shrink-0" />
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* Face Hint */}
              <div className="border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold">
                <span>{isFaculty ? '← Move center for Profile' : '← Move left for Projects'}</span>
                <PixelSpark cell="3px" color="#FF98F4" />
              </div>
            </div>

            {/* FACE 3: LEFT (Projects & Builds - Non-Faculty Only) */}
            {!isFaculty && (
              <div
                className={clsx(
                  'absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all',
                  currentFace === 2 ? 'ring-3 ring-peri shadow-[0_0_20px_rgba(111,33,173,0.4)]' : ''
                )}
                style={{
                  transform: 'rotateY(-90deg) translateZ(150px)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full">
                      BUILDS
                    </span>
                    <span className="rounded-full border border-ink bg-peri text-cream px-2 py-0.5 text-[9px] font-extrabold uppercase">
                      FACE 3/3 • PROJECTS
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="pixel text-[9px] text-lime bg-ink px-2 py-0.5 rounded">
                      CONTRIBUTIONS
                    </span>
                    <h3 className="mt-1 font-display text-lg font-black uppercase tracking-tight text-ink">
                      Projects &amp; Sprints
                    </h3>
                  </div>

                  {/* Projects List */}
                  <div className="mt-3 space-y-2.5">
                    {projects.map((p, idx) => (
                      <div
                        key={idx}
                        className="rounded-[16px] border-2 border-ink bg-creamDeep p-3 shadow-hard-soft"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display text-xs font-black uppercase text-ink">
                            {p.title}
                          </h4>
                          <span className="pixel text-[7.5px] rounded-full border border-ink bg-lime px-2 py-0.5 text-ink shrink-0">
                            {p.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-inkSoft leading-relaxed">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Face Hint */}
                <div className="border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold">
                  <span>Move center for Profile →</span>
                  <PixelSpark cell="3px" color="#6663FD" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cube Face Controller Navigation (Options Panel) */}
        {/* Isolated so hovering or clicking options NEVER moves the cube */}
        <div
          data-options-panel="true"
          onMouseEnter={() => {
            setIsHoveringOptions(true)
            setMouseTilt({ x: 0, y: 0 })
          }}
          onMouseMove={(e) => {
            e.stopPropagation()
            if (!isHoveringOptions) setIsHoveringOptions(true)
            if (mouseTilt.x !== 0 || mouseTilt.y !== 0) setMouseTilt({ x: 0, y: 0 })
          }}
          onMouseLeave={() => {
            setIsHoveringOptions(false)
          }}
          className="mt-6 sm:mt-10 flex flex-col items-center gap-3 w-full pb-2 relative z-30"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const prev = ((currentFace - 1 + maxFaces) % maxFaces) as 0 | 1 | 2
                handleSelectFaceManual(prev)
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard transition-transform active:scale-90 hover:bg-lime"
              aria-label="Previous cube face"
            >
              <ChevronLeft size={18} strokeWidth={2.5} />
            </button>

            <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-cream p-1 shadow-hard">
              <button
                type="button"
                onClick={() => handleSelectFaceManual(0)}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all',
                  currentFace === 0
                    ? 'bg-lime text-ink shadow-[2px_2px_0_#000]'
                    : 'text-ink hover:text-peri'
                )}
              >
                <User size={12} />
                <span>Profile</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectFaceManual(1)}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all',
                  currentFace === 1
                    ? 'bg-pink text-ink shadow-[2px_2px_0_#000]'
                    : 'text-ink hover:text-peri'
                )}
              >
                <Share2 size={12} />
                <span>{isFaculty ? 'Advisory' : 'Socials'}</span>
              </button>

              {!isFaculty && (
                <button
                  type="button"
                  onClick={() => handleSelectFaceManual(2)}
                  className={clsx(
                    'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all',
                    currentFace === 2
                      ? 'bg-peri text-cream shadow-[2px_2px_0_#000]'
                      : 'text-ink hover:text-peri'
                  )}
                >
                  <FolderGit2 size={12} />
                  <span>Projects</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = ((currentFace + 1) % maxFaces) as 0 | 1 | 2
                handleSelectFaceManual(next)
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard transition-transform active:scale-90 hover:bg-lime"
              aria-label="Next cube face"
            >
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </div>

          <p className="pixel text-[8.5px] text-cream/90 text-center">
            {isFaculty
              ? 'CLICK BUTTONS OR MOVE OVER CUBE TO ROTATE'
              : 'CLICK TABS TO LOCK FACE • MOVE OVER CUBE TO TILT'}
          </p>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default MemberCubeModal

"use client";
import { useNavigation, PageName } from '../../context/NavigationContext'
const sdcLogo = '/images/logo.png'

interface FooterLink {
  label: string
  page: PageName
  anchor?: string
}

const FOOTER_LINKS: FooterLink[] = [
  { label: 'About', page: 'about' },
  { label: 'Events', page: 'events' },
  { label: 'Team', page: 'team' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact', page: 'contact' },
  { label: 'FAQ', page: 'about', anchor: '#faq' },
]

export function Footer() {
  const { navigate } = useNavigation()

  return (
    <footer className="relative w-full overflow-hidden rounded-b-[20px] bg-sky border-t-2 border-ink">
      <div className="grid gap-8 px-6 py-12 md:px-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4 lg:grid-cols-2">
          {FOOTER_LINKS.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => navigate(l.page, l.anchor)}
              className="w-fit text-left text-sm font-extrabold uppercase tracking-[0.14em] text-peri transition-opacity hover:opacity-70"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="max-w-sm">
          <button
            type="button"
            onClick={() => navigate('about')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="SDC CIT About"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-white p-1.5 shadow-[3px_3px_0_#000] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_#000]">
              <img
                src={sdcLogo}
                alt="SDC CIT Logo"
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div>
              <p className="pixel text-xl text-ink md:text-2xl leading-none">
                SDC<span className="text-peri">*</span>
              </p>
              <p className="pixel text-[8px] md:text-[9px] text-inkSoft tracking-widest mt-1">
                STUDENT DEVELOPERS CELL
              </p>
            </div>
          </button>
          <p className="mt-4 text-xs font-medium leading-relaxed text-inkSoft md:text-[13px]">
            Student Developers Cell, Coimbatore Institute of Technology.
            Speed coding events, open-source projects, workshops, and community every Friday.
          </p>
          <p className="mt-2 text-[11px] font-bold text-inkSoft/80">
            2026 SDC CIT © All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
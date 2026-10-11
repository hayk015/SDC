"use client";
import { useState, useEffect, useCallback } from 'react'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { Button } from '../ui/Button'
import { useNavigation, PageName } from '../../context/NavigationContext'
const sdcLogo = '/images/logo.png'

interface NavItem {
  label: string
  page: PageName
  anchor?: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', page: 'about' },
  { label: 'Events', page: 'events' },
  { label: 'Team', page: 'team' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact', page: 'contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { currentPage, navigate } = useNavigation()

  const close = useCallback(() => setOpen(false), [])

  const handleNavClick = (item: NavItem) => {
    navigate(item.page, item.anchor)
    close()
  }

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-cream">
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink px-4 py-3.5 sm:px-6 md:px-8">
        <button
          type="button"
          onClick={() => navigate('about')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="SDC CIT About"
        >
          <div className="relative flex h-8 w-8 md:h-9 md:w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-white p-1 shadow-[2px_2px_0_#000] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0_#000]">
            <img
              src={sdcLogo}
              alt="SDC CIT Logo"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <div className="flex flex-col">
            <span className="pixel text-[13px] md:text-[14px] leading-none font-bold tracking-tight text-ink">
              SDC<span className="text-peri">*</span>
            </span>
            <span className="pixel text-[7.5px] text-inkSoft tracking-widest uppercase mt-0.5">
              CIT CELL
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-3 lg:gap-5" aria-label="Primary">
          <div className="hidden items-center gap-4 lg:gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.page === currentPage && (!item.anchor || item.page !== 'home')
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={clsx(
                    'text-xs font-bold uppercase tracking-[0.08em] transition-colors',
                    isActive ? 'text-ink underline underline-offset-4 decoration-cyan decoration-2' : 'text-inkSoft hover:text-peri'
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Quick search shortcut trigger */}
          <button
            type="button"
            onClick={() => navigate('events')}
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500 hover:border-slate-300 hover:bg-slate-100 transition lg:flex"
            title="Search events and projects"
          >
            <span className="text-slate-400">Quick search</span>
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-600 shadow-sm">
              ⌘K
            </kbd>
          </button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('home', '#join')}
            className="shadow-[2px_2px_0_#000] font-black uppercase text-xs tracking-wider px-3.5 py-1.5"
          >
            Join SDC
          </Button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-cream p-1 transition-transform active:scale-90 md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
          </button>
        </nav>
      </div>

      {/* Mobile navigation drawer */}
      <div
        className={clsx(
          'menu-overlay fixed inset-x-0 top-[73px] bottom-0 z-30 flex flex-col items-center justify-center gap-5 transition-all duration-300 md:hidden',
          open ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
        )}
      >
        <div className="flex flex-col items-center gap-2 mb-2">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink bg-white p-2 shadow-hard">
            <img src={sdcLogo} alt="SDC CIT" className="h-full w-full object-contain" />
          </div>
          <span className="pixel text-sm text-ink font-bold">SDC CIT</span>
        </div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => handleNavClick(item)}
            className={clsx(
              'font-display text-2xl font-black uppercase tracking-tight transition-colors',
              item.page === currentPage ? 'text-peri' : 'hover:text-peri'
            )}
          >
            {item.label}
          </button>
        ))}
        <div className="pt-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              navigate('home', '#join')
              close()
            }}
          >
            Join Now
          </Button>
        </div>
      </div>
    </header>
  )
}
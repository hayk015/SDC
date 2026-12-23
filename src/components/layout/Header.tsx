"use client";
import { useState, useEffect, useCallback } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import { useNavigation, PageName } from '../../context/NavigationContext';

const sdcLogo = '/logo.png';

interface NavItem {
  label: string;
  page: PageName;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', page: 'about' },
  { label: 'Events', page: 'events' },
  { label: 'Team', page: 'team' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact', page: 'contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentPage, navigate } = useNavigation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  const handleNavClick = (page: PageName) => {
    navigate(page);
    close();
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center p-2.5 sm:p-4">
        <div
          className={clsx(
            'flex w-full max-w-[1360px] items-center justify-between gap-2 sm:gap-4 rounded-full border px-2.5 py-2 pl-4 sm:pl-5 backdrop-blur-[18px] transition-all duration-300 ease-kringle',
            scrolled
              ? 'border-[#110E1B]/15 bg-[#F5F4F8]/92 shadow-[0_12px_36px_-12px_rgba(17,14,27,0.18)]'
              : 'border-[#110E1B]/10 bg-[#F5F4F8]/80 shadow-[0_8px_30px_-14px_rgba(17,14,27,0.12)]'
          )}
        >
          {/* Logo Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
            aria-label="SDC CIT Home"
          >
            <img
              src={sdcLogo}
              alt="SDC CIT Logo"
              className="h-6 w-auto object-contain transition-transform duration-300 ease-kringle group-hover:scale-110"
            />
            <span className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.04em] leading-none text-ink">
              sdc<sup className="text-[12px] font-semibold ml-0.5 text-logoMagenta">®</sup>
            </span>
          </button>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = item.page === currentPage;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  className={clsx(
                    'kringle-ui transition-colors duration-300 ease-kringle relative py-1',
                    isActive
                      ? 'text-ink font-semibold'
                      : 'text-inkSoft hover:text-ink'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-logoMagenta" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-ink py-2.5 pl-5 pr-2.5 text-[14px] font-medium leading-[1.3] text-white transition-colors duration-300 ease-kringle hover:bg-logoMagenta"
            >
              <span>Join the cell</span>
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-logoMagenta text-white transition-all duration-300 ease-kringle group-hover:bg-ink group-hover:rotate-45">
                <ArrowUpRight size={13} strokeWidth={2.5} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-logoMagenta text-white transition-transform duration-200 active:scale-90 md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
            >
              <Menu size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Kringle Mobile Full-Screen Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
            onClick={close}
          />
          <div className="fixed inset-2.5 flex flex-col justify-between overflow-hidden rounded-[28px] bg-logoMagenta p-6 text-white shadow-kringle-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={sdcLogo} alt="SDC" className="h-6 w-auto brightness-0 invert" />
                <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                  sdc®
                </span>
              </div>
              <button
                type="button"
                onClick={close}
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-ink text-white transition-transform active:scale-90"
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <nav className="flex flex-col items-start gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  className="font-display text-[44px] font-semibold leading-[1.05] tracking-[-0.04em] text-white transition-opacity hover:opacity-75 text-left"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex flex-col gap-1">
              <span className="kringle-micro text-white/75">Student Developers Cell · CIT</span>
              <a
                href="mailto:sdcofficial@cit.edu.in"
                className="kringle-lead text-white underline decoration-white/50 underline-offset-4"
              >
                sdcofficial@cit.edu.in
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

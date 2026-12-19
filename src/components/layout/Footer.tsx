"use client";
import { ArrowUpRight } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { ImageTrail } from '../kringle/ImageTrail';
import { InfinityBand } from '../kringle/InfinityBand';

const TRAIL_IMAGES = [
  '/event/inaguration/WhatsApp Image 2026-10-05 at 14.30.20.jpeg',
  '/event/skillissues/DAW06183.JPG.jpeg',
  '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.10.34.jpeg',
  '/event/DSAChallenge/WhatsApp Image 2026-10-05 at 15.13.17.jpeg',
  '/event/howtopich/WhatsApp Image 2026-10-05 at 15.17.18.jpeg',
  '/event/git/WhatsApp Image 2026-10-05 at 15.23.24 (1).jpeg',
  '/event/inaguration/WhatsApp Image 2026-10-05 at 14.41.35.jpeg',
  '/event/skillissues/WhatsApp Image 2026-10-05 at 15.05.40.jpeg',
  '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.11.50.jpeg',
  '/event/howtopich/WhatsApp Image 2026-10-05 at 15.21.16.jpeg',
];

export function Footer() {
  const { navigate } = useNavigation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Curtain reveal spacer inside document flow */}
      <div className="pointer-events-none relative h-[100vh] min-h-[680px] sm:min-h-[720px] w-full" aria-hidden="true" />

      {/* Fixed underlay dark footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-0 flex h-[100vh] min-h-[680px] sm:min-h-[720px] flex-col items-center justify-between overflow-hidden bg-ink px-5 pb-6 pt-24 text-white sm:px-8 sm:pb-7 sm:pt-28">
        {/* Interactive Pointer Image Trail */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
          <ImageTrail images={TRAIL_IMAGES} size={190} spacing={110} lifetime={1.35} rotation={10} radius={14} />
        </div>

        {/* Footer Top Bar */}
        <div className="relative z-10 flex w-full max-w-[1360px] flex-col items-center justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <span className="kringle-micro text-white/50">Got an idea or sprint pitch?</span>
            <a
              href="mailto:sdcofficial@cit.edu.in"
              className="kringle-h4 text-white transition-colors duration-300 ease-kringle hover:text-logoMagentaLight"
            >
              sdcofficial@cit.edu.in
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 pt-1">
            <a
              href="https://www.instagram.com/sdc_cit/"
              target="_blank"
              rel="noopener noreferrer"
              className="kringle-ui text-white/75 transition-colors duration-300 hover:text-white"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/sdc-cit/"
              target="_blank"
              rel="noopener noreferrer"
              className="kringle-ui text-white/75 transition-colors duration-300 hover:text-white"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => navigate('events')}
              className="kringle-ui text-white/75 transition-colors duration-300 hover:text-white"
            >
              Events
            </button>
            <button
              type="button"
              onClick={() => navigate('team')}
              className="kringle-ui text-white/75 transition-colors duration-300 hover:text-white"
            >
              Team
            </button>
          </div>
        </div>

        {/* Center Infinity Ribbon + Circular CTA */}
        <div className="relative z-10 flex w-full max-w-[1360px] flex-1 items-center justify-center py-3 sm:py-6 min-h-0">
          <div className="absolute inset-x-0 bottom-3 top-3 sm:bottom-6 sm:top-6">
            <InfinityBand
              text="Let’s build something new ✦ sdcofficial@cit.edu.in ✦ "
              bandColor="#D808C8"
              textColor="#FFFFFF"
              fontSize={32}
              bandWidth={62}
              speed={58}
              hoverBoost={3}
              onClick={() => navigate('contact')}
            />
          </div>

          <button
            type="button"
            onClick={() => navigate('contact')}
            className="group relative z-20 flex h-[122px] w-[122px] sm:h-[150px] sm:w-[150px] flex-col items-center justify-center gap-1.5 rounded-full bg-canvas text-ink shadow-[0_0_0_10px_#110E1B] transition-transform duration-500 ease-kringle hover:scale-105 hover:-rotate-6"
          >
            <ArrowUpRight
              size={24}
              strokeWidth={1.75}
              className="text-ink transition-transform duration-300 ease-kringle group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span className="kringle-ui font-medium text-ink">Join SDC</span>
          </button>
        </div>

        {/* Footer Bottom Bar */}
        <div className="relative z-10 flex w-full max-w-[1360px] flex-col items-center justify-between gap-3 sm:flex-row">
          <span className="kringle-micro text-white/50">
            © 2026 Student Developers Cell · CIT Coimbatore
          </span>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={() => navigate('about')}
              className="kringle-ui text-white/75 transition-colors hover:text-white"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigate('events')}
              className="kringle-ui text-white/75 transition-colors hover:text-white"
            >
              Events
            </button>
            <button
              type="button"
              onClick={() => navigate('team')}
              className="kringle-ui text-white/75 transition-colors hover:text-white"
            >
              Team
            </button>
            <button
              type="button"
              onClick={() => navigate('blog')}
              className="kringle-ui text-white/75 transition-colors hover:text-white"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="kringle-ui text-white/75 transition-colors hover:text-white"
            >
              Contact
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="kringle-ui text-white/75 transition-colors hover:text-white"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </>
  );
}


import '../index.css';
import { NavigationProvider } from '../context/NavigationContext';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PageIntroSplash } from '../components/ui/PageIntroSplash';

export const metadata = {
  title: 'SDC CIT | Student Developers Cell',
  description: 'Speed coding and hack nights for builders. Open every Friday at CIT Coimbatore.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800;900&family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-lime focus:text-ink focus:px-5 focus:py-2.5 focus:rounded-full focus:font-extrabold focus:border-2 focus:border-ink focus:shadow-hard">Skip to content</a>
        <NavigationProvider>
          <PageIntroSplash />
          <div className="poster relative overflow-hidden">
            <div className="pointer-events-none fixed -right-12 top-0 w-[450px] lg:w-[600px] h-[450px] lg:h-[600px] opacity-35 select-none z-0 hidden sm:block">
              <img src="/images/sdc-3d-flow-ribbon.png" alt="" className="w-full h-full object-contain animate-float" style={{ animationDuration: '12s' }} />
            </div>
            <div className="pointer-events-none fixed -top-32 -left-32 h-[450px] w-[450px] rounded-full bg-cyan/10 blur-3xl z-0 transform-gpu translate-z-0 will-change-transform" />
            <div className="pointer-events-none fixed top-1/2 -right-32 h-[450px] w-[450px] rounded-full bg-pink/10 blur-3xl z-0 transform-gpu translate-z-0 will-change-transform" />
            <div className="poster-mat relative z-10">
              <div className="poster-frame">
                <Header />
                <main id="main-content">
                  {children}
                </main>
                <Footer />
              </div>
            </div>
          </div>
        </NavigationProvider>
      </body>
    </html>
  );
}

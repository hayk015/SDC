import '../index.css';
import { NavigationProvider } from '../context/NavigationContext';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export const metadata = {
  title: 'SDC CIT | Student Developers Cell — Build, Twist & Ship',
  description:
    'Student Developers Cell at Coimbatore Institute of Technology. Speed coding sprints, hackathons, AI & full-stack builds every Friday.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Geist:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-logoMagenta focus:text-white focus:px-5 focus:py-2.5 focus:rounded-full focus:font-semibold"
        >
          Skip to content
        </a>
        <NavigationProvider>
          <Header />
          <div className="relative z-10 bg-canvas overflow-x-clip">
            <main id="main-content">{children}</main>
          </div>
          <Footer />
        </NavigationProvider>
      </body>
    </html>
  );
}

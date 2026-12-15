import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Wall from './components/Wall';
import { About, Productions } from './components/StudioSections';
import Packages from './components/Packages';
import PackagesPage from './components/PackagesPage';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { TopLevelErrorBoundary } from './components/ErrorBoundary';
import { start as startSmoothScroll, destroy as destroySmoothScroll } from './lib/smoothScroll';

export default function App() {
  // Smooth scrolling for the whole page
  useEffect(() => {
    startSmoothScroll();
    return () => {
      destroySmoothScroll();
    };
  }, []);

  const isPackagesPage = ['/packages', '/packages.html'].includes(window.location.pathname.replace(/\/+$/, ''));

  return (
    <TopLevelErrorBoundary>
      {isPackagesPage ? <PackagesPage /> : (
      <div id="top" className="min-h-screen bg-paper text-ink">
        {/* Skip link */}
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Header />

        <main id="main-content" tabIndex={-1}>
          {/* The hero stays pinned only while the wall slides up over it */}
          <div className="relative">
            <Hero />
            <Wall />
          </div>

          <About />
          <Packages />
          <Productions />
          <Contact />
        </main>

        <Footer />
      </div>
      )}
    </TopLevelErrorBoundary>
  );
}

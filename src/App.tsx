import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { gsap } from 'gsap';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import BackToTop from '@/components/BackToTop';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Agriculture from '@/pages/Agriculture';
import Construction from '@/pages/Construction';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import NotFound from '@/pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ChevronTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [stage, setStage] = useState<'idle' | 'cover' | 'swap'>('idle');
  const coverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDisplayLocation(location);
      return;
    }
    setStage('cover');
    const tl = gsap.timeline({
      onComplete: () => {
        setDisplayLocation(location);
        setStage('swap');
        requestAnimationFrame(() => {
          const panels = coverRef.current?.querySelectorAll('.chevron-panel');
          if (panels) {
            gsap.to(panels, {
              xPercent: 100,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power3.in',
              onComplete: () => {
                setStage('idle');
                gsap.set(panels, { xPercent: -100 });
              },
            });
          }
        });
      },
    });
    const panels = coverRef.current?.querySelectorAll('.chevron-panel');
    if (panels) {
      gsap.set(panels, { xPercent: -100 });
      tl.to(panels, { xPercent: 0, duration: 0.45, stagger: 0.07, ease: 'power3.out' });
    }
    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    if (stage === 'swap') setStage('idle');
  }, [stage]);

  const covering = stage === 'cover';

  return (
    <>
      <div key={displayLocation.pathname}>{children}</div>
      <div
        ref={coverRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex"
        style={{ visibility: covering ? 'visible' : 'hidden' }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="chevron-panel h-full flex-1 bg-ink"
            style={{ transform: 'translateX(-100%)' }}
          >
            <div
              className="h-full w-full bg-cover bg-center opacity-[0.07]"
              style={{ backgroundImage: 'url(/images/drone-sunset-field.jpg)' }}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white">
          <Loader />
          <Header />
          <main className="flex-1 pt-20">
            <ChevronTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/agriculture" element={<Agriculture />} />
                <Route path="/construction" element={<Construction />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ChevronTransition>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

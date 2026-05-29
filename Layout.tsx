import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const tickerCbRef = useRef<((time: number) => void) | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    tickerCbRef.current = tickerCallback;

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (tickerCbRef.current) {
        gsap.ticker.remove(tickerCbRef.current);
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Kill all ScrollTriggers on route change to prevent stale triggers
    ScrollTrigger.getAll().forEach((st) => st.kill());
    ScrollTrigger.refresh();

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-[100dvh]">
      <Navbar />
      <main>{children}</main>
      <Footer />

      {/* Sticky Mobile Call Bar */}
      <a
        href="tel:+447312256333"
        className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-center gap-2 py-3.5 bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] transition-all duration-300 active:scale-[0.98]"
        style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.3)' }}
      >
        <Phone size={18} />
        Call Now: 07312 256333
      </a>

      {/* Mobile bottom padding to account for call bar */}
      <div className="block md:hidden h-[56px]" />
    </div>
  );
}

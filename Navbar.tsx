import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import gsap from 'gsap';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 }
      );
    }
  }, []);

  useEffect(() => {
    if (mobileMenuRef.current && mobileOpen) {
      const links = mobileMenuRef.current.querySelectorAll('.mobile-link');
      gsap.fromTo(
        links,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }
      );
    }
  }, [mobileOpen]);

  return (
    <>
      <nav
        ref={navRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center"
      >
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(10,22,40,0.85)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
        />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start leading-none">
            <span className="font-space font-bold text-[20px] text-white tracking-tight">
              Confirmation
            </span>
            <span
              className="font-mono font-bold text-[10px] text-amber-400 tracking-[0.15em] mt-0.5"
            >
              DATA
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative font-sans font-medium text-[14px] tracking-[0.02em] transition-colors duration-300 group"
                  style={{ color: isActive ? '#FBBF24' : '#FFFFFF' }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 h-[1px] bg-amber-400 transition-transform duration-300 origin-left"
                    style={{
                      width: '100%',
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                  <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              );
            })}
          </div>

          {/* Right side: Phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            {/* Visible phone number */}
            <a
              href="tel:+447312256333"
              className="flex items-center gap-1.5 font-sans font-medium text-[14px] text-white hover:text-amber-400 transition-colors duration-300"
            >
              <Phone size={14} />
              07312 256333
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[14px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-300 hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]"
            >
              Get a Quote
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden relative z-10 text-amber-400"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ background: '#0A1628' }}
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className="mobile-link font-space font-semibold text-[32px] transition-colors duration-300"
                style={{ color: isActive ? '#FBBF24' : '#FFFFFF' }}
              >
                {link.label}
              </Link>
            );
          })}
          {/* Mobile menu phone */}
          <a
            href="tel:+447312256333"
            className="mobile-link mt-2 flex items-center gap-2 font-sans font-semibold text-[18px] text-amber-400"
          >
            <Phone size={20} />
            07312 256333
          </a>
          <Link
            to="/contact"
            className="mobile-link mt-4 inline-flex items-center px-8 py-4 rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[16px]"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </>
  );
}

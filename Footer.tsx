import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;
    const cols = footerRef.current.querySelectorAll('.footer-col');
    gsap.fromTo(
      cols,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <footer ref={footerRef} className="bg-navy-950 pt-20 pb-10 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1.5fr] gap-12">
          {/* Column 1 - Brand */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <div className="flex flex-col items-start leading-none mb-4">
              <span className="font-space font-bold text-[20px] text-white tracking-tight">
                Confirmation
              </span>
              <span className="font-mono font-bold text-[10px] text-amber-400 tracking-[0.15em] mt-0.5">
                DATA
              </span>
            </div>
            <p className="font-sans text-[14px] text-muted leading-relaxed">
              Professional electrical services across Greater London. From installations to inspections, we power your property with expertise and care.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 className="font-space font-semibold text-[14px] text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/services' },
                { label: 'About', path: '/about' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-sans text-[14px] text-muted hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 className="font-space font-semibold text-[14px] text-white mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+447312256333"
                  className="inline-flex items-center gap-1.5 font-sans text-[14px] text-amber-400 hover:text-amber-300 transition-colors duration-300"
                >
                  <Phone size={14} />
                  07312 256333
                </a>
              </li>
              <li className="font-sans text-[14px] text-muted">
                12 Holberton Gardens, London NW10 6BA
              </li>
              <li className="font-sans text-[14px] text-muted">
                Open 24 Hours
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="font-sans text-[13px] text-muted">
            &copy; 2025 Confirmation Data Ltd. All rights reserved.
          </p>
          <p className="font-sans text-[13px] text-muted">
            Company No. 12639331 &middot; Electrical Services
          </p>
        </div>
      </div>
    </footer>
  );
}

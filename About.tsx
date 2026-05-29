import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Clock,
  Award,
  Eye,
  Phone,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────── Section 1: Page Hero ──────────────────────── */
function PageHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      tl.fromTo(
        '.hero-label',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, delay: 0.1 }
      )
        .fromTo(
          '.hero-headline span',
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.06 },
          '-=0.2'
        )
        .fromTo(
          '.hero-sub',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.3'
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        minHeight: '360px',
        height: '45vh',
        background: '#0A1628',
      }}
    >
      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(251,191,36,0.03) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 text-center px-6 max-w-[1280px] mx-auto pt-[72px]">
        <p
          className="hero-label font-mono font-bold text-[12px] uppercase tracking-[0.12em] mb-4"
          style={{ color: '#FBBF24', opacity: 0 }}
        >
          ABOUT US
        </p>
        <h1
          className="hero-headline font-space font-bold text-white mb-5"
          style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
          }}
        >
          {'The People Behind Your Power'.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-[0.3em]" style={{ opacity: 0 }}>
              {word}
            </span>
          ))}
        </h1>
        <p
          className="hero-sub font-sans text-[18px] max-w-[560px] mx-auto"
          style={{ color: '#94A3B8', opacity: 0 }}
        >
          Meet Mehdi and the team delivering trusted electrical services across
          London since 2020.
        </p>
      </div>
    </section>
  );
}

/* ──────────────────────── Section 2: Owner Profile ──────────────────────── */
function OwnerProfile() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.owner-image-wrap',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        '.owner-content > *',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[72px] md:py-[120px] px-6"
      style={{ background: '#0F1D32' }}
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
        {/* Portrait */}
        <div
          className="owner-image-wrap relative"
          style={{ opacity: 0, borderLeft: '4px solid #FBBF24', borderRadius: '16px' }}
        >
          <div
            className="overflow-hidden"
            style={{ borderRadius: '16px', boxShadow: '0 0 60px rgba(251,191,36,0.06)' }}
          >
            <img
              src="/mehdi-portrait.jpg"
              alt="Mehdi — Lead Electrician at Confirmation Data Ltd"
              className="w-full object-cover"
              style={{ aspectRatio: '3/4' }}
              loading="eager"
            />
          </div>
        </div>

        {/* Biography */}
        <div className="owner-content">
          <p
            className="font-mono font-bold text-[12px] uppercase tracking-[0.12em] mb-3"
            style={{ color: '#FBBF24' }}
          >
            LEAD ELECTRICIAN
          </p>
          <h2
            className="font-space font-bold text-white mb-2"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Mehdi
          </h2>
          <p className="font-sans text-[18px] mb-6" style={{ color: '#94A3B8' }}>
            Founder, Confirmation Data Ltd
          </p>
          <p
            className="font-sans text-[17px] mb-5"
            style={{ color: '#94A3B8', lineHeight: 1.7 }}
          >
            Mehdi founded Confirmation Data Ltd with a simple mission: to provide
            London with electrical services built on honesty, skill, and respect.
            With years of hands-on experience across domestic, commercial, and
            industrial projects, he leads every job with the same commitment to
            quality — whether it's a quick socket repair or a full building rewire.
          </p>
          <p
            className="font-sans text-[17px] mb-6"
            style={{ color: '#94A3B8', lineHeight: 1.7 }}
          >
            Customers know Mehdi for arriving on time, working cleanly, and
            explaining every step of the process. No jargon, no surprises — just
            professional electrical work done right. That approach has earned
            Confirmation Data Ltd a 5-star reputation across London.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-sans font-medium text-[15px] transition-colors duration-300 group"
            style={{ color: '#FBBF24' }}
          >
            Meet the Team
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── Section 3: Company Values ──────────────────────── */
const values = [
  {
    icon: Clock,
    title: 'Always On Time',
    text: 'We respect your schedule. When we say we\'ll be there, we mean it. Punctuality is the foundation of our customer relationships.',
  },
  {
    icon: Award,
    title: 'Workmanship That Lasts',
    text: 'We don\'t cut corners. Every connection, every cable, every test is done to the highest industry standard — BS 7671 and beyond.',
  },
  {
    icon: Eye,
    title: 'No Hidden Surprises',
    text: 'Clear quotes, honest advice, and full explanations of the work needed. You\'ll know exactly what you\'re paying for before we start.',
  },
];

function CompanyValues() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.values-header > *',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        }
      );
      gsap.fromTo(
        '.value-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.values-grid', start: 'top 85%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[72px] md:py-[100px] px-6"
      style={{ background: '#F1F5F9' }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="values-header mb-12">
          <p
            className="font-mono font-bold text-[12px] uppercase tracking-[0.12em] mb-3"
            style={{ color: '#FBBF24' }}
          >
            OUR VALUES
          </p>
          <h2
            className="font-space font-semibold"
            style={{
              fontSize: 'clamp(28px, 3vw, 48px)',
              color: '#0A1628',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            What We Stand For
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="values-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="value-card transition-all duration-400"
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '48px 40px',
                  border: '1px solid rgba(0,0,0,0.04)',
                }}
              >
                <div
                  className="w-20 h-20 flex items-center justify-center mb-6"
                  style={{
                    background: 'rgba(251,191,36,0.08)',
                    borderRadius: '50%',
                  }}
                >
                  <Icon size={40} style={{ color: '#FBBF24' }} />
                </div>
                <h3
                  className="font-space font-semibold mb-3"
                  style={{
                    fontSize: 'clamp(20px, 2vw, 28px)',
                    color: '#0A1628',
                    lineHeight: 1.15,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {val.title}
                </h3>
                <p
                  className="font-sans text-[16px]"
                  style={{ color: '#64748B', lineHeight: 1.6 }}
                >
                  {val.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── Section 4: Stats Bar ──────────────────────── */
function StatsBar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [ratingVal, setRatingVal] = useState(0);
  const [yearsVal, setYearsVal] = useState(0);
  const animated = useRef(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          if (animated.current) return;
          animated.current = true;

          const ratingObj = { val: 0 };
          const yearsObj = { val: 0 };

          gsap.to(ratingObj, {
            val: 5.0,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => setRatingVal(parseFloat(ratingObj.val.toFixed(1))),
          });

          gsap.to(yearsObj, {
            val: 5,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => setYearsVal(Math.round(yearsObj.val)),
          });

          gsap.fromTo(
            '.stat-label-wrap',
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.1,
              delay: 0.6,
              ease: 'power2.out',
            }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const stats = [
    { number: ratingVal.toFixed(1), label: 'Google Rating', sublabel: '2+ reviews', isAmber: true },
    { number: `${yearsVal}+`, label: 'Years Experience', sublabel: 'Since 2020', isAmber: false },
    { number: '24/7', label: 'Availability', sublabel: 'Emergency callouts', isAmber: false },
    { number: 'London', label: 'Full Coverage', sublabel: 'All boroughs served', isAmber: false, mobileShort: 'LDN' },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-[60px] md:py-[80px] px-6"
      style={{ background: '#162544' }}
    >
      <div className="max-w-[1000px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center"
            style={{
              borderRight:
                i < stats.length - 1
                  ? '1px solid rgba(255,255,255,0.06)'
                  : 'none',
            }}
          >
            <span
              className="font-space font-bold mb-2"
              style={{
                fontSize: 'clamp(48px, 6vw, 96px)',
                lineHeight: 0.85,
                letterSpacing: '-0.03em',
                color: stat.isAmber ? '#FBBF24' : '#FFFFFF',
              }}
            >
              <span className="hidden md:inline">{stat.number}</span>
              <span className="md:hidden">{stat.mobileShort || stat.number}</span>
            </span>
            <div className="stat-label-wrap" style={{ opacity: 0 }}>
              <p
                className="font-mono text-[13px] uppercase tracking-[0.08em] mb-1"
                style={{ color: '#94A3B8' }}
              >
                {stat.label}
              </p>
              <p className="font-sans text-[14px]" style={{ color: '#94A3B8' }}>
                {stat.sublabel}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────── Section 5: Our Story ──────────────────────── */
function OurStory() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-text > *',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
      gsap.fromTo(
        '.story-image',
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[72px] md:py-[100px] px-6"
      style={{ background: '#F8FAFC' }}
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
        {/* Text Column */}
        <div className="story-text">
          <p
            className="font-mono font-bold text-[12px] uppercase tracking-[0.12em] mb-3"
            style={{ color: '#FBBF24' }}
          >
            OUR STORY
          </p>
          <h2
            className="font-space font-semibold mb-6"
            style={{
              fontSize: 'clamp(28px, 3vw, 48px)',
              color: '#0A1628',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Built on Hard Work
            <br />
            &amp; Happy Customers
          </h2>
          <p
            className="font-sans text-[17px] mb-5"
            style={{ color: '#64748B', lineHeight: 1.7 }}
          >
            Confirmation Data Ltd was founded in 2020 when Mehdi saw a gap in the
            market for an electrician who truly put customers first. Too many
            Londoners had stories of no-shows, unclear pricing, and shoddy work. He
            set out to change that.
          </p>
          <p
            className="font-sans text-[17px] mb-5"
            style={{ color: '#64748B', lineHeight: 1.7 }}
          >
            Starting with domestic jobs in the Kensal Green area, word spread
            quickly. Fair prices, respectful service, and meticulous workmanship —
            customers recommended Mehdi to friends and family, and the business grew.
          </p>
          <p
            className="font-sans text-[17px]"
            style={{ color: '#64748B', lineHeight: 1.7 }}
          >
            Today, Confirmation Data Ltd serves the whole of Greater London. From a
            one-man operation to a trusted name in electrical services, the mission
            hasn't changed: arrive on time, do great work, treat every customer with
            respect.
          </p>
        </div>

        {/* Image Column */}
        <div
          className="story-image"
          style={{ borderRadius: '16px', opacity: 0 }}
        >
          <div
            className="overflow-hidden"
            style={{
              borderRadius: '16px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
            }}
          >
            <img
              src="/london-aerial.jpg"
              alt="Aerial view of London residential area"
              className="w-full object-cover"
              style={{ aspectRatio: '16/10' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── Section 6: CTA Banner ──────────────────────── */
function CTABanner() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power2.out' },
      });

      tl.fromTo(
        '.cta-headline',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          '.cta-subtext',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          '.cta-buttons > *',
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          '-=0.2'
        )
        .fromTo(
          '.cta-trust',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4 },
          '-=0.2'
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-[72px] md:py-[100px] px-6"
      style={{ background: '#0A1628', position: 'relative', overflow: 'hidden' }}
    >
      {/* Radial amber glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(251,191,36,0.04) 0%, transparent 60%)',
        }}
      />
      <div className="relative z-10 max-w-[1280px] mx-auto text-center">
        <h2
          className="cta-headline font-space font-bold text-white mb-4"
          style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            opacity: 0,
          }}
        >
          Let&apos;s Get Your Project Started
        </h2>
        <p
          className="cta-subtext font-sans text-[18px] mb-8"
          style={{ color: '#94A3B8', opacity: 0 }}
        >
          Contact us today for a free, no-obligation quote.
        </p>

        <div
          className="cta-buttons flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
        >
          <a
            href="tel:+447312256333"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]"
            style={{
              background: '#FBBF24',
              color: '#0A1628',
              opacity: 0,
            }}
          >
            <Phone size={18} />
            Call: 07312 256333
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 rounded-full font-sans font-semibold text-[15px] tracking-[0.01em] border-[1.5px] transition-all duration-300"
            style={{
              borderColor: '#FBBF24',
              color: '#FBBF24',
              background: 'transparent',
              opacity: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#FBBF24';
              e.currentTarget.style.color = '#0A1628';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#FBBF24';
            }}
          >
            Send a Message
          </Link>
        </div>

        <p
          className="cta-trust font-mono text-[13px] tracking-[0.05em]"
          style={{ color: '#94A3B8', opacity: 0 }}
        >
          Available 24/7 &middot; Free Quotes &middot; All London Areas
        </p>
      </div>
    </section>
  );
}

/* ──────────────────────── Main About Page ──────────────────────── */
export default function About() {
  return (
    <div>
      <PageHero />
      <OwnerProfile />
      <CompanyValues />
      <StatsBar />
      <OurStory />
      <CTABanner />
    </div>
  );
}

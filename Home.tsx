import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Zap,
  ClipboardCheck,
  BatteryCharging,
  Clock,
  ShieldCheck,
  ThumbsUp,
  Star,
  Phone,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ─── Hero Section ─── */
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !bgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.hero-label',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.2 }
      );
      const words = sectionRef.current?.querySelectorAll('.hero-word');
      if (words) {
        gsap.fromTo(
          words,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power2.out',
            delay: 0.3,
          }
        );
      }
      gsap.fromTo(
        '.hero-sub',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.6 }
      );
      gsap.fromTo(
        '.hero-cta',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 0.8 }
      );
      gsap.fromTo(
        '.hero-trust',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 1.0 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = ['Powering', 'London', 'with', 'Expert', 'Electrical', 'Care'];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/hero-bg.jpg"
        alt="London skyline at dusk"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0 }}
      />
      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,22,40,0.6), rgba(10,22,40,0.85))',
        }}
      />
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-[72px]">
        <span
          className="hero-label font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-6"
          style={{ opacity: 0 }}
        >
          LONDON ELECTRICAL SERVICES
        </span>
        <h1
          className="font-space font-bold text-white leading-[0.9] tracking-[-0.04em] mb-6"
          style={{
            fontSize: 'clamp(48px, 8vw, 120px)',
            opacity: 1,
          }}
        >
          {headlineWords.map((word, i) => (
            <span key={i} className="hero-word inline-block mr-[0.25em]" style={{ opacity: 0 }}>
              {word}
            </span>
          ))}
        </h1>
        <p
          className="hero-sub font-sans text-[20px] text-muted max-w-[640px] leading-[1.5] mb-8"
          style={{ opacity: 0 }}
        >
          From start to finish — professional electrical services for homes, businesses,
          and industries across Greater London. Available 24/7.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
          <a
            href="tel:+447312256333"
            className="hero-cta inline-flex items-center gap-2 px-8 py-[14px] rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-300 hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]"
            style={{ opacity: 0 }}
          >
            <Phone size={18} />
            Call 07312 256333
          </a>
          <Link
            to="/contact"
            className="hero-cta inline-flex items-center px-8 py-[14px] rounded-full border-[1.5px] border-amber-400 text-amber-400 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-400 hover:text-navy-950"
            style={{ opacity: 0 }}
          >
            Get a Free Quote
          </Link>
        </div>
        {/* Trust Bar */}
        <div
          className="hero-trust flex items-center gap-6 sm:gap-8"
          style={{ opacity: 0 }}
        >
          {[
            { value: '5.0★', label: 'Google Rating' },
            { value: '24/7', label: 'Emergency Service' },
            { value: 'London', label: 'Full Coverage' },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-6 sm:gap-8">
              <div className="text-center">
                <div className="font-space font-bold text-[18px] sm:text-[20px] text-white">
                  {stat.value}
                </div>
                <div className="font-sans text-[12px] sm:text-[13px] text-muted">
                  {stat.label}
                </div>
              </div>
              {i < 2 && (
                <div
                  className="hidden sm:block w-[1px] h-8"
                  style={{ background: 'rgba(255,255,255,0.1)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Services Overview Section ─── */
function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      image: '/wiring-install.jpg',
      icon: <Zap size={48} className="text-amber-400" />,
      title: 'Domestic & Commercial',
      desc: 'Complete electrical installations, rewiring, and upgrades for homes, offices, retail spaces, and industrial facilities throughout London.',
      link: '/services',
    },
    {
      image: '/eicr-testing.jpg',
      icon: <ClipboardCheck size={48} className="text-amber-400" />,
      title: 'Testing & Certification',
      desc: 'EICR testing, periodic inspections, and full electrical safety certification. Keeping your property compliant and safe.',
      link: '/services',
    },
    {
      image: '/ev-charging.jpg',
      icon: <BatteryCharging size={48} className="text-amber-400" />,
      title: 'EV Charging & Smart Installations',
      desc: 'Professional EV charging point installation, smart lighting systems, fire alarms, and smoke detection for modern properties.',
      link: '/services',
    },
  ];

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;
    const ctx = gsap.context(() => {
      const container = containerRef.current!;
      const totalScroll = container.scrollWidth - window.innerWidth;

      gsap.fromTo(
        '.services-label',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.to(container, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] bg-navy-900 overflow-hidden"
    >
      <span
        className="services-label font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] absolute top-10 left-[5vw] z-10"
        style={{ opacity: 0 }}
      >
        OUR SERVICES
      </span>
      <div
        ref={containerRef}
        className="flex items-center h-[100dvh] pl-[5vw] gap-6"
        style={{ willChange: 'transform' }}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 rounded-3xl overflow-hidden"
            style={{
              width: '85vw',
              height: '70vh',
            }}
          >
            {/* Card Background */}
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(10,22,40,0.7)' }}
            />
            {/* Card Content */}
            <div className="relative z-10 flex flex-col justify-end h-full p-10 sm:p-16">
              <div className="mb-4">{card.icon}</div>
              <h3
                className="font-space font-semibold text-white mb-3"
                style={{ fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
              >
                {card.title}
              </h3>
              <p className="font-sans text-[18px] text-muted leading-relaxed max-w-[600px] mb-4">
                {card.desc}
              </p>
              <Link
                to={card.link}
                className="font-sans font-medium text-[14px] text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                Learn More <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        ))}
        {/* Spacer at end */}
        <div className="flex-shrink-0 w-[5vw]" />
      </div>
    </section>
  );
}

/* ─── Why Choose Us Section ─── */
function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const trustCards = [
    {
      icon: <Clock size={40} className="text-amber-400" />,
      title: 'Available 24/7',
      text: "Electrical emergencies don't wait. We're available around the clock for urgent callouts across Greater London.",
    },
    {
      icon: <ShieldCheck size={40} className="text-amber-400" />,
      title: 'Fully Certified & Insured',
      text: 'All work completed to BS 7671 standards. NICEIC registered with full public liability insurance for your peace of mind.',
    },
    {
      icon: <ThumbsUp size={40} className="text-amber-400" />,
      title: '5-Star Rated Service',
      text: 'Every customer receives professional, respectful service. Our reviews speak for themselves — fair pricing and quality workmanship guaranteed.',
    },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
      gsap.fromTo(
        '.why-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.why-cards', start: 'top 80%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-slate-100 py-[72px] lg:py-[120px] px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="why-header mb-12 lg:mb-16" style={{ opacity: 0 }}>
          <span className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] block mb-4">
            WHY CHOOSE US
          </span>
          <h2
            className="font-space font-semibold text-navy-950"
            style={{
              fontSize: 'clamp(28px, 3vw, 48px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Trusted by Londoners
            <br />
            for Over 5 Years
          </h2>
        </div>
        <div className="why-cards grid grid-cols-1 md:grid-cols-3 gap-8">
          {trustCards.map((card, i) => (
            <div
              key={i}
              className="why-card bg-white rounded-2xl p-8 lg:p-10 transition-all duration-400 hover:translate-y-[-4px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)]"
              style={{
                opacity: 0,
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                style={{ background: 'rgba(251,191,36,0.1)' }}
              >
                {card.icon}
              </div>
              <h3
                className="font-space font-semibold text-navy-950 mb-3"
                style={{
                  fontSize: 'clamp(20px, 2vw, 28px)',
                  lineHeight: 1.15,
                  letterSpacing: '-0.01em',
                }}
              >
                {card.title}
              </h3>
              <p className="font-sans text-[16px] text-muted-light leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About Preview Section ─── */
function AboutPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-img',
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
        }
      );
      gsap.fromTo(
        '.about-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about-text-col', start: 'top 75%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-navy-900 py-[72px] lg:py-[120px] px-6"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
        {/* Image */}
        <div className="about-img" style={{ opacity: 0 }}>
          <img
            src="/electrician-working.jpg"
            alt="Electrician at work"
            className="w-full rounded-2xl object-cover"
            style={{
              aspectRatio: '4/5',
              boxShadow: '0 0 80px rgba(251,191,36,0.08)',
            }}
          />
        </div>
        {/* Content */}
        <div className="about-text-col">
          <span
            className="about-content font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] block mb-4"
            style={{ opacity: 0 }}
          >
            ABOUT US
          </span>
          <h2
            className="about-content font-space font-semibold text-white mb-6"
            style={{
              fontSize: 'clamp(28px, 3vw, 48px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              opacity: 0,
            }}
          >
            From Start to
            <br />
            Finish — We Handle
            <br />
            It All
          </h2>
          <p
            className="about-content font-sans text-[18px] text-muted leading-[1.6] mb-4"
            style={{ opacity: 0 }}
          >
            Confirmation Data Ltd is a London-based electrical services company built on
            reliability, expertise, and respect for every customer. Led by Mehdi, our team
            brings years of hands-on experience to every project — from a simple socket
            replacement to complete commercial rewiring.
          </p>
          <p
            className="about-content font-sans text-[16px] text-muted leading-relaxed mb-6"
            style={{ opacity: 0 }}
          >
            We take pride in our work. Clean installations, honest pricing, and a commitment
            to safety standards that exceed expectations. That's the Confirmation Data
            difference.
          </p>
          <Link
            to="/about"
            className="about-content inline-flex items-center font-sans font-medium text-[15px] text-amber-400 group"
            style={{ opacity: 0 }}
          >
            Learn Our Story
            <span className="ml-2 transition-transform group-hover:translate-x-1">&rarr;</span>
            <span className="block h-[1px] bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left absolute bottom-0 left-0 right-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials Section ─── */
function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      quote:
        "Mehdi arrived on time and with great respect identified the problem and fixed it. He also replaced the fuse box with a new one and arranged and installed all the wiring. I recommend him.",
      author: 'Ehsan Yavarkhani',
      stars: 5,
    },
    {
      quote:
        "Fair price good attitude definitely use this company again very soon for my kitchen cabling",
      author: 'Zohreh Doraji',
      stars: 5,
    },
  ];

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;
    const ctx = gsap.context(() => {
      const container = containerRef.current!;
      const totalScroll = container.scrollWidth - window.innerWidth;

      gsap.to(container, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalScroll * 1.5}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] bg-navy-950 overflow-hidden"
    >
      <span className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] absolute top-10 left-[5vw] z-10">
        TESTIMONIALS
      </span>
      <h2
        className="font-space font-semibold text-white absolute z-10"
        style={{
          fontSize: 'clamp(28px, 3vw, 48px)',
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          top: '80px',
          left: '5vw',
        }}
      >
        What Our
        <br />
        Customers Say
      </h2>
      <div
        ref={containerRef}
        className="flex items-center h-[100dvh] pl-[5vw] pt-[120px] gap-6"
        style={{ willChange: 'transform' }}
      >
        {reviews.map((review, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 bg-navy-800 rounded-3xl p-10 sm:p-16 flex flex-col justify-between"
            style={{
              width: '60vw',
              minHeight: '50vh',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div>
              <span
                className="font-space font-bold text-[120px] text-amber-400 leading-none block mb-4"
                style={{ opacity: 0.3, lineHeight: 0.7 }}
              >
                &ldquo;
              </span>
              <p
                className="font-space text-white leading-[1.3] mb-8"
                style={{ fontSize: 'clamp(20px, 3vw, 32px)' }}
              >
                {review.quote}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.stars }).map((_, si) => (
                  <Star key={si} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="font-sans font-semibold text-[16px] text-white">
                {review.author}
              </p>
            </div>
          </div>
        ))}
        <div className="flex-shrink-0 w-[5vw]" />
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-headline',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
      gsap.fromTo(
        '.cta-sub',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
      gsap.fromTo(
        '.cta-btn',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          delay: 0.3,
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
      className="relative bg-navy-900 py-[72px] lg:py-[120px] px-6 overflow-hidden"
    >
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(251,191,36,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center max-w-[720px] mx-auto">
        <h2
          className="cta-headline font-space font-bold text-white mb-5"
          style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
            opacity: 0,
          }}
        >
          Ready to Get Started?
        </h2>
        <p
          className="cta-sub font-sans text-[18px] text-muted leading-relaxed mb-8 max-w-[560px]"
          style={{ opacity: 0 }}
        >
          Call us now for a free quote or emergency callout. We're ready to help.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <a
            href="tel:+447312256333"
            className="cta-btn inline-flex items-center px-8 py-[14px] rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-300 hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]"
            style={{ opacity: 0 }}
          >
            Call: 07312 256333
          </a>
          <Link
            to="/contact"
            className="cta-btn inline-flex items-center px-8 py-[14px] rounded-full border-[1.5px] border-amber-400 text-amber-400 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-400 hover:text-navy-950"
            style={{ opacity: 0 }}
          >
            Get a Quote
          </Link>
        </div>
        <p className="font-mono text-[13px] text-muted tracking-[0.05em]">
          Available 24/7 &middot; All London Areas
        </p>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <AboutPreviewSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

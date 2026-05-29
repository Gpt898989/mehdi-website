import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Zap,
  ClipboardCheck,
  Cable,
  Plug,
  FileCheck,
  BatteryCharging,
  Lightbulb,
  Bell,
  Flame,
  Search,
  Check,
  ChevronDown,
  Phone,
  MapPin,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ─── data ─── */

const services = [
  {
    icon: Zap,
    title: 'Domestic & Commercial Electrical',
    description:
      'Complete electrical services tailored to your property type — from residential homes to large commercial premises.',
    features: ['Full & partial rewiring', 'New circuit installations', 'Consumer unit upgrades'],
  },
  {
    icon: ClipboardCheck,
    title: 'Testing & Inspection',
    description:
      'Comprehensive electrical testing to ensure your property meets all safety regulations and insurance requirements.',
    features: ['EICR certificates', 'Periodic inspection reports', 'Fault diagnosis & reporting'],
  },
  {
    icon: Cable,
    title: 'Wiring & Rewiring',
    description:
      'Expert wiring services for renovations, extensions, and new builds. Clean, organized, and fully compliant installations.',
    features: ['First & second fix wiring', 'Extension wiring', 'Faulty wiring replacement'],
  },
  {
    icon: Plug,
    title: 'New Wiring Installations',
    description:
      'Complete electrical systems for new builds, loft conversions, and property extensions from the ground up.',
    features: ['Complete system design', 'Building regulation compliance', 'Final connection & certification'],
  },
  {
    icon: FileCheck,
    title: 'EICR Testing',
    description:
      'Electrical Installation Condition Reports for landlords, homeowners, and businesses. Stay compliant and safe.',
    features: ['Landlord safety certificates', 'Insurance compliance', 'Detailed digital reports'],
  },
  {
    icon: BatteryCharging,
    title: 'EV Charging Installation',
    description:
      'Future-proof your property with professional EV charging point installation for homes and commercial car parks.',
    features: ['Home EV charger fitting', 'Commercial charge points', 'Grant application assistance'],
  },
  {
    icon: Lightbulb,
    title: 'Lighting Installation',
    description:
      'Interior and exterior lighting solutions — from ambient home lighting to full commercial LED retrofits.',
    features: ['LED upgrades & retrofits', 'Smart lighting systems', 'Emergency lighting'],
  },
  {
    icon: Bell,
    title: 'Smoke Alarms',
    description:
      'Installation and maintenance of mains-powered interconnected smoke and heat alarm systems.',
    features: ['Mains-powered interlinked alarms', 'BS 5839-6 compliance', 'Annual testing & servicing'],
  },
  {
    icon: Flame,
    title: 'Fire Alarm Panels',
    description:
      'Design, installation, and maintenance of commercial fire alarm systems and control panels.',
    features: ['Fire alarm system design', 'Panel installation & commissioning', 'Ongoing maintenance contracts'],
  },
  {
    icon: Search,
    title: 'Fault Finding',
    description:
      'Rapid electrical fault diagnosis and repair. We identify problems quickly and fix them right the first time.',
    features: ['Rapid response callouts', 'Advanced diagnostic tools', 'Permanent solutions, not patches'],
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Get in Touch',
    text: 'Call, WhatsApp, or fill out our online form. Tell us what you need.',
  },
  {
    num: '02',
    title: 'Free Assessment',
    text: "We'll visit your property, assess the work, and provide a clear, no-obligation quote.",
  },
  {
    num: '03',
    title: 'Expert Installation',
    text: 'Our certified electricians complete the work to the highest standards, on time and on budget.',
  },
  {
    num: '04',
    title: 'Certification',
    text: 'All work is tested, certified, and backed by our guarantee. You receive all documentation.',
  },
];

const coverageTags = [
  'Central London',
  'North London',
  'North West London',
  'West London',
  'East London',
  'South London',
];

const faqItems = [
  {
    q: 'What areas do you cover?',
    a: 'We cover all of Greater London. Based in Kensal Green (NW10), we regularly work across Central, North, West, East, and South London. No callout is too far.',
  },
  {
    q: 'Are you available for emergency callouts?',
    a: 'Yes — we operate 24/7 for electrical emergencies. Call 07312 256333 anytime for urgent assistance.',
  },
  {
    q: 'Do you provide certificates?',
    a: 'Absolutely. All work comes with appropriate certification including EICRs, Minor Works certificates, and Building Regulation compliance documents.',
  },
  {
    q: 'How quickly can you start?',
    a: 'For emergencies, we aim to respond within the hour. For planned work, we typically book within 1–3 business days depending on scope.',
  },
  {
    q: 'What are your rates?',
    a: 'We provide free, no-obligation quotes for all jobs. Our pricing is transparent and competitive — no hidden fees. Contact us for a tailored estimate.',
  },
  {
    q: 'Are you qualified and insured?',
    a: 'Yes. All work is completed to BS 7671 standards. We hold full public liability insurance for your complete peace of mind.',
  },
];

/* ─── component ─── */

export default function Services() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroLabelRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);

  const gridSectionRef = useRef<HTMLDivElement>(null);
  const gridHeaderRef = useRef<HTMLDivElement>(null);
  const gridCardsRef = useRef<HTMLDivElement>(null);

  const processSectionRef = useRef<HTMLDivElement>(null);
  const processHeaderRef = useRef<HTMLDivElement>(null);
  const processStepsRef = useRef<HTMLDivElement>(null);

  const areasSectionRef = useRef<HTMLDivElement>(null);
  const areasLeftRef = useRef<HTMLDivElement>(null);
  const areasRightRef = useRef<HTMLDivElement>(null);

  const faqSectionRef = useRef<HTMLDivElement>(null);
  const faqHeaderRef = useRef<HTMLDivElement>(null);
  const faqListRef = useRef<HTMLDivElement>(null);

  const ctaSectionRef = useRef<HTMLDivElement>(null);
  const ctaHeadlineRef = useRef<HTMLHeadingElement>(null);
  const ctaSubRef = useRef<HTMLParagraphElement>(null);
  const ctaBtnsRef = useRef<HTMLDivElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  /* ── hero entrance animation ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      if (heroLabelRef.current) {
        tl.fromTo(heroLabelRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.1);
      }
      if (heroHeadlineRef.current) {
        tl.fromTo(
          heroHeadlineRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.2
        );
      }
      if (heroSubRef.current) {
        tl.fromTo(heroSubRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.4);
      }
      if (heroCtaRef.current) {
        tl.fromTo(heroCtaRef.current, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.5);
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  /* ── grid section scroll animation ── */
  useEffect(() => {
    if (!gridSectionRef.current) return;
    const ctx = gsap.context(() => {
      if (gridHeaderRef.current) {
        gsap.fromTo(
          gridHeaderRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: gridHeaderRef.current, start: 'top 85%', once: true },
          }
        );
      }
      if (gridCardsRef.current) {
        const cards = gridCardsRef.current.querySelectorAll('.service-card');
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger: gridCardsRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, gridSectionRef);
    return () => ctx.revert();
  }, []);

  /* ── process section scroll animation ── */
  useEffect(() => {
    if (!processSectionRef.current) return;
    const ctx = gsap.context(() => {
      if (processHeaderRef.current) {
        gsap.fromTo(
          processHeaderRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: processHeaderRef.current, start: 'top 85%', once: true },
          }
        );
      }
      if (processStepsRef.current) {
        const steps = processStepsRef.current.querySelectorAll('.process-step');
        gsap.fromTo(
          steps,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: processStepsRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, processSectionRef);
    return () => ctx.revert();
  }, []);

  /* ── areas section scroll animation ── */
  useEffect(() => {
    if (!areasSectionRef.current) return;
    const ctx = gsap.context(() => {
      if (areasLeftRef.current) {
        gsap.fromTo(
          areasLeftRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: areasSectionRef.current, start: 'top 75%', once: true },
          }
        );
      }
      if (areasRightRef.current) {
        gsap.fromTo(
          areasRightRef.current,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: areasSectionRef.current, start: 'top 75%', once: true },
          }
        );
      }
      const tags = areasLeftRef.current?.querySelectorAll('.area-tag');
      if (tags && tags.length > 0) {
        gsap.fromTo(
          tags,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: { trigger: areasLeftRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, areasSectionRef);
    return () => ctx.revert();
  }, []);

  /* ── faq section scroll animation ── */
  useEffect(() => {
    if (!faqSectionRef.current) return;
    const ctx = gsap.context(() => {
      if (faqHeaderRef.current) {
        gsap.fromTo(
          faqHeaderRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: faqHeaderRef.current, start: 'top 85%', once: true },
          }
        );
      }
      if (faqListRef.current) {
        const items = faqListRef.current.querySelectorAll('.faq-item');
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: { trigger: faqListRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, faqSectionRef);
    return () => ctx.revert();
  }, []);

  /* ── cta section scroll animation ── */
  useEffect(() => {
    if (!ctaSectionRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ctaSectionRef.current, start: 'top 80%', once: true },
        defaults: { ease: 'power2.out' },
      });
      if (ctaHeadlineRef.current) {
        tl.fromTo(ctaHeadlineRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0);
      }
      if (ctaSubRef.current) {
        tl.fromTo(ctaSubRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.15);
      }
      if (ctaBtnsRef.current) {
        tl.fromTo(ctaBtnsRef.current, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.25);
      }
    }, ctaSectionRef);
    return () => ctx.revert();
  }, []);

  /* ── cleanup all ScrollTriggers on unmount ── */
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      {/* ═══════════ SECTION 1: HERO ═══════════ */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center pt-[72px]"
        style={{
          minHeight: '50vh',
          height: 'auto',
          background: '#0A1628',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(251,191,36,0.03) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-24 md:py-32 text-center flex flex-col items-center">
          <div
            ref={heroLabelRef}
            className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-6"
            style={{ opacity: 0 }}
          >
            OUR SERVICES
          </div>
          <h1
            ref={heroHeadlineRef}
            className="font-space font-bold text-white leading-[0.95] tracking-[-0.03em]"
            style={{
              fontSize: 'clamp(36px, 5vw, 72px)',
              opacity: 0,
              textWrap: 'balance',
            }}
          >
            Complete Electrical
            <br />
            Solutions for Every
            <br />
            Property
          </h1>
          <p
            ref={heroSubRef}
            className="font-sans text-[18px] text-muted leading-relaxed mt-6 max-w-[600px]"
            style={{ opacity: 0 }}
          >
            From homes to commercial buildings — professional, certified, and always on time.
          </p>
          <div ref={heroCtaRef} className="mt-8" style={{ opacity: 0 }}>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3.5 rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-300 hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 2: SERVICES GRID ═══════════ */}
      <section
        ref={gridSectionRef}
        className="bg-slate-100"
        style={{ padding: 'clamp(72px, 8vw, 100px) 0' }}
      >
        <div className="max-w-[1280px] mx-auto px-6">
          <div ref={gridHeaderRef} className="mb-14" style={{ opacity: 0 }}>
            <div className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-4">
              WHAT WE DO
            </div>
            <h2
              className="font-space font-semibold text-navy-950 tracking-[-0.02em]"
              style={{ fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.05 }}
            >
              Professional Electrical Services
            </h2>
          </div>

          <div
            ref={gridCardsRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="service-card group bg-white rounded-[16px] p-8 md:p-10 transition-all"
                  style={{
                    border: '1px solid rgba(0,0,0,0.06)',
                    opacity: 0,
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = 'translateY(-4px)';
                    el.style.boxShadow = '0 16px 48px rgba(0,0,0,0.08)';
                    el.style.borderColor = 'rgba(251,191,36,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = 'translateY(0)';
                    el.style.boxShadow = 'none';
                    el.style.borderColor = 'rgba(0,0,0,0.06)';
                  }}
                >
                  <div
                    className="w-[72px] h-[72px] rounded-full flex items-center justify-center mb-6"
                    style={{ background: 'rgba(251,191,36,0.08)' }}
                  >
                    <Icon size={44} className="text-amber-400" strokeWidth={1.5} />
                  </div>
                  <h3
                    className="font-space font-semibold text-navy-950 mb-3"
                    style={{ fontSize: 'clamp(20px, 2vw, 28px)', lineHeight: 1.15, letterSpacing: '-0.01em' }}
                  >
                    {service.title}
                  </h3>
                  <p className="font-sans text-[15px] text-muted-light leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <ul className="space-y-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check size={14} className="text-amber-400 flex-shrink-0" strokeWidth={3} />
                        <span className="font-sans text-[14px] text-muted-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 3: PROCESS ═══════════ */}
      <section
        ref={processSectionRef}
        className="bg-slate-50"
        style={{ padding: 'clamp(72px, 8vw, 100px) 0' }}
      >
        <div className="max-w-[1280px] mx-auto px-6">
          <div ref={processHeaderRef} className="text-center mb-16" style={{ opacity: 0 }}>
            <div className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-4">
              HOW IT WORKS
            </div>
            <h2
              className="font-space font-semibold text-navy-950 tracking-[-0.02em]"
              style={{ fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.05, textWrap: 'balance' }}
            >
              Simple. Professional.
              <br />
              From Start to Finish.
            </h2>
          </div>

          <div
            ref={processStepsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
          >
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className="process-step relative text-center lg:text-left"
                style={{ opacity: 0 }}
              >
                <div
                  className="font-mono font-bold text-[48px] mb-4"
                  style={{ color: '#FBBF24', opacity: 0.6 }}
                >
                  {step.num}
                </div>
                {i < processSteps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-6 left-full w-full h-[1px] border-t border-dashed"
                    style={{ borderColor: 'rgba(0,0,0,0.1)' }}
                  />
                )}
                <h3
                  className="font-space font-semibold text-navy-950 mb-3"
                  style={{ fontSize: 'clamp(20px, 2vw, 28px)', lineHeight: 1.15, letterSpacing: '-0.01em' }}
                >
                  {step.title}
                </h3>
                <p className="font-sans text-[15px] text-muted-light leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 4: SERVICE AREAS ═══════════ */}
      <section
        ref={areasSectionRef}
        className="bg-navy-900"
        style={{ padding: 'clamp(72px, 8vw, 100px) 0' }}
      >
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-10 items-center">
            <div ref={areasLeftRef} style={{ opacity: 0 }}>
              <div className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-4">
                COVERAGE
              </div>
              <h2
                className="font-space font-semibold text-white tracking-[-0.02em] mb-6"
                style={{ fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.05 }}
              >
                Serving All of
                <br />
                Greater London
              </h2>
              <p className="font-sans text-[16px] text-muted leading-relaxed mb-8">
                Based in NW10 (Kensal Green), we cover all London boroughs. No job is too small or too far — from emergency callouts in central London to full rewiring projects in the outer boroughs.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {coverageTags.map((tag) => (
                  <span
                    key={tag}
                    className="area-tag inline-flex items-center gap-1.5 px-[18px] py-2 rounded-full font-sans text-[13px] text-white transition-transform duration-300 hover:scale-105"
                    style={{
                      background: '#162544',
                      opacity: 0,
                    }}
                  >
                    <MapPin size={12} className="text-amber-400" />
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center font-sans font-medium text-[15px] text-amber-400 hover:text-amber-300 transition-colors duration-300 group"
              >
                Check Your Area
                <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>

            <div ref={areasRightRef} className="rounded-[16px] overflow-hidden" style={{ opacity: 0 }}>
              <iframe
                title="Service Area Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.8588192342!2d-0.2391!3d51.5361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487610c1c5b50ac9%3A0x4c3b5c1c5b1c5b1c!2sKensal%20Green%2C%20London%20NW10!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                className="w-full"
                style={{
                  height: '400px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  filter: 'grayscale(30%) invert(90%) contrast(85%)',
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 5: FAQ ═══════════ */}
      <section
        ref={faqSectionRef}
        className="bg-slate-100"
        style={{ padding: 'clamp(72px, 8vw, 100px) 0' }}
      >
        <div className="max-w-[800px] mx-auto px-6">
          <div ref={faqHeaderRef} className="text-center mb-14" style={{ opacity: 0 }}>
            <div className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-4">
              FAQ
            </div>
            <h2
              className="font-space font-semibold text-navy-950 tracking-[-0.02em]"
              style={{ fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.05 }}
            >
              Common Questions
            </h2>
          </div>

          <div ref={faqListRef}>
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="faq-item"
                  style={{
                    borderBottom: '1px solid rgba(0,0,0,0.08)',
                    opacity: 0,
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between py-6 text-left group"
                  >
                    <span
                      className="font-space font-semibold text-navy-950 pr-4"
                      style={{ fontSize: '18px', lineHeight: 1.3 }}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      size={20}
                      className="text-navy-950 flex-shrink-0 transition-transform duration-300"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300 ease-out"
                    style={{
                      maxHeight: isOpen ? '300px' : '0px',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <p
                      className="font-sans text-[16px] text-muted-light leading-relaxed pb-6"
                      style={{ paddingTop: '0px' }}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 6: CTA BANNER ═══════════ */}
      <section
        ref={ctaSectionRef}
        className="relative"
        style={{
          background: '#0A1628',
          padding: 'clamp(64px, 6vw, 80px) 0',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(251,191,36,0.06) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 text-center">
          <h2
            ref={ctaHeadlineRef}
            className="font-space font-bold text-white tracking-[-0.02em] mb-4"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 0.95,
              opacity: 0,
            }}
          >
            Need an Electrician?
          </h2>
          <p
            ref={ctaSubRef}
            className="font-sans text-[18px] text-muted mb-8"
            style={{ opacity: 0 }}
          >
            Call now for a free quote or emergency callout.
          </p>
          <div ref={ctaBtnsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
            <a
              href="tel:+447312256333"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 hover:bg-amber-300 hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)]"
            >
              <Phone size={18} />
              Call: 07312 256333
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center font-sans font-medium text-[15px] text-amber-400 hover:text-amber-300 transition-colors duration-300"
            >
              Or Request a Callback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

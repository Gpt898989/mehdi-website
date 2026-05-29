import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertTriangle,
  Phone,
  MapPin,
  Clock,
  Globe,
  Send,
  CheckCircle,
  FileText,
  ShieldCheck,
  MessageSquare,
  ChevronRight,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

/* ------------------------------------------------------------------ */
/*  Service options                                                    */
/* ------------------------------------------------------------------ */
const serviceOptions = [
  'Select a service...',
  'Domestic Electrical',
  'Commercial Electrical',
  'Industrial Electrical',
  'EICR Testing',
  'EV Charging',
  'Emergency / Fault Finding',
  'Other',
];

/* ------------------------------------------------------------------ */
/*  Contact Page                                                       */
/* ------------------------------------------------------------------ */
export default function Contact() {
  /* ---- Form state ---- */
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  /* ---- Refs for GSAP ---- */
  const heroRef = useRef<HTMLDivElement>(null);
  const heroLabelRef = useRef<HTMLSpanElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerContentRef = useRef<HTMLDivElement>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  /* ---- Form handlers ---- */
  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      // Clear error when user types
      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.phone.trim()) newErrors.phone = 'Please enter your phone number';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.service || formData.service === 'Select a service...') {
      newErrors.service = 'Please select a service type';
    }
    if (!formData.message.trim()) newErrors.message = 'Please describe your project';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (validate()) {
        setSubmitted(true);
      }
    },
    [validate]
  );

  const closeModal = useCallback(() => {
    setSubmitted(false);
    setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    setErrors({});
  }, []);

  /* ---- GSAP Animations ---- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Hero animations */
      if (heroLabelRef.current) {
        gsap.fromTo(
          heroLabelRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, delay: 0.1, ease: 'power2.out' }
        );
      }
      if (heroHeadlineRef.current) {
        const words = heroHeadlineRef.current.querySelectorAll('.hero-word');
        gsap.fromTo(
          words,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.06,
            ease: 'power2.out',
            delay: 0.2,
          }
        );
      }
      if (heroSubRef.current) {
        gsap.fromTo(
          heroSubRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, delay: 0.4, ease: 'power2.out' }
        );
      }

      /* Emergency banner */
      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { y: '-100%', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: 0.3,
          }
        );
      }
      if (bannerContentRef.current) {
        gsap.fromTo(
          bannerContentRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, delay: 0.5 }
        );
      }

      /* Form section */
      if (formContainerRef.current) {
        gsap.fromTo(
          formContainerRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formSectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      /* Contact detail blocks */
      if (detailsRef.current) {
        const blocks = detailsRef.current.querySelectorAll('.contact-block');
        gsap.fromTo(
          blocks,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formSectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }

      /* Map */
      if (mapRef.current) {
        gsap.fromTo(
          mapRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            delay: 0.5,
            scrollTrigger: {
              trigger: mapRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      /* Trust signals */
      if (trustRef.current) {
        const items = trustRef.current.querySelectorAll('.trust-item');
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: trustRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      /* Final CTA */
      if (ctaRef.current) {
        const ctaChildren = ctaRef.current.querySelectorAll('.cta-item');
        gsap.fromTo(
          ctaChildren,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  /* ---- Shared input classes ---- */
  const inputBase =
    'w-full h-[48px] rounded-lg border px-4 font-sans text-[15px] text-navy-950 ' +
    'bg-white outline-none transition-all duration-200 ' +
    'focus:border-amber-400 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.15)]';
  const inputError = ' border-red-400 focus:border-red-400';
  const inputNormal = ' border-[rgba(0,0,0,0.12)]';

  return (
    <div>
      {/* ============================================================ */}
      {/* SECTION 1 — Page Hero                                        */}
      {/* ============================================================ */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center pt-[72px]"
        style={{
          height: '40vh',
          minHeight: '320px',
          background: '#0A1628',
        }}
      >
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-[640px]">
          <span
            ref={heroLabelRef}
            className="font-mono font-bold text-[12px] text-amber-400 uppercase tracking-[0.15em] mb-4"
            style={{ opacity: 0 }}
          >
            GET IN TOUCH
          </span>
          <h1
            ref={heroHeadlineRef}
            className="font-space font-bold text-white leading-[0.95]"
            style={{
              fontSize: 'clamp(36px, 5vw, 72px)',
              letterSpacing: '-0.03em',
            }}
          >
            <span className="hero-word inline-block" style={{ opacity: 0 }}>
              Let's
            </span>{' '}
            <span className="hero-word inline-block" style={{ opacity: 0 }}>
              Talk
            </span>
            <br />
            <span className="hero-word inline-block" style={{ opacity: 0 }}>
              Electrical
            </span>
          </h1>
          <p
            ref={heroSubRef}
            className="font-sans text-[18px] text-muted mt-4 max-w-[520px]"
            style={{ opacity: 0 }}
          >
            Free quotes, emergency callouts, and expert advice. We're here to
            help.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 — Emergency Banner                                 */}
      {/* ============================================================ */}
      <div
        ref={bannerRef}
        className="relative z-20"
        style={{ background: '#FBBF24', opacity: 0 }}
      >
        <div
          ref={bannerContentRef}
          className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4"
          style={{ opacity: 0 }}
        >
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <AlertTriangle size={24} style={{ color: '#0A1628' }} />
            <span
              className="font-space font-semibold text-[16px]"
              style={{ color: '#0A1628' }}
            >
              Electrical Emergency? Call us now —
            </span>
            <a
              href="tel:+447312256333"
              className="font-space font-bold text-[18px] underline underline-offset-2 transition-all duration-200 hover:opacity-70"
              style={{ color: '#0A1628' }}
            >
              07312 256333
            </a>
          </div>
          <span
            className="font-sans text-[14px] hidden sm:block"
            style={{ color: '#0A1628', opacity: 0.5 }}
          >
            |
          </span>
          <span
            className="font-sans text-[14px]"
            style={{ color: '#0A1628', opacity: 0.7 }}
          >
            Available 24/7 across London
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* SECTION 3 — Contact Form & Details                           */}
      {/* ============================================================ */}
      <section
        ref={formSectionRef}
        style={{ background: '#F1F5F9', padding: '100px 0' }}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* ---- Left Column — Form ---- */}
          <div
            ref={formContainerRef}
            className="w-full lg:w-[55%] bg-white rounded-2xl p-8 md:p-12"
            style={{
              border: '1px solid rgba(0,0,0,0.06)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
              opacity: 0,
            }}
          >
            <div className="mb-8">
              <h2
                className="font-space font-semibold text-navy-950"
                style={{
                  fontSize: 'clamp(20px, 2vw, 28px)',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.15,
                }}
              >
                Request a Free Quote
              </h2>
              <p className="font-sans text-[15px] text-muted-light mt-2">
                Fill in the details below and we'll get back to you within 24
                hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Name + Phone row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block font-sans font-medium text-[14px] text-navy-950 mb-1.5">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={handleChange}
                    className={
                      inputBase +
                      (errors.name ? inputError : inputNormal)
                    }
                  />
                  {errors.name && (
                    <p className="text-red-400 text-[13px] mt-1 font-sans">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block font-sans font-medium text-[14px] text-navy-950 mb-1.5">
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="07XXX XXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className={
                      inputBase +
                      (errors.phone ? inputError : inputNormal)
                    }
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-[13px] mt-1 font-sans">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="block font-sans font-medium text-[14px] text-navy-950 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={
                    inputBase +
                    (errors.email ? inputError : inputNormal)
                  }
                />
                {errors.email && (
                  <p className="text-red-400 text-[13px] mt-1 font-sans">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Service Type */}
              <div className="mb-5">
                <label className="block font-sans font-medium text-[14px] text-navy-950 mb-1.5">
                  Type of Service <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={
                      inputBase +
                      (errors.service ? inputError : inputNormal) +
                      ' appearance-none pr-10'
                    }
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt === 'Select a service...' ? '' : opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronRight
                    size={18}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-light rotate-90 pointer-events-none"
                  />
                </div>
                {errors.service && (
                  <p className="text-red-400 text-[13px] mt-1 font-sans">
                    {errors.service}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block font-sans font-medium text-[14px] text-navy-950 mb-1.5">
                  Tell Us About Your Project{' '}
                  <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Describe the work you need, preferred dates, and any other details..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={
                    inputBase +
                    (errors.message ? inputError : inputNormal) +
                    ' py-3 min-h-[120px] resize-vertical'
                  }
                />
                {errors.message && (
                  <p className="text-red-400 text-[13px] mt-1 font-sans">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className={'w-full h-[52px] rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] tracking-[0.01em] inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-amber-300 hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(251,191,36,0.25)] active:scale-[0.99]'}
              >
                Send Enquiry
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* ---- Right Column — Contact Details ---- */}
          <div ref={detailsRef} className="w-full lg:w-[45%] flex flex-col gap-10">
            {/* Block 1 — Call Us */}
            <div className="contact-block flex gap-4" style={{ opacity: 0 }}>
              <div
                className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.08)' }}
              >
                <Phone size={32} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-space font-semibold text-[18px] text-navy-950">
                  Call Us
                </h3>
                <a
                  href="tel:+447312256333"
                  className="block font-sans font-medium text-[20px] text-navy-950 hover:text-amber-400 transition-colors duration-200 mt-1"
                >
                  07312 256333
                </a>
                <p className="font-sans text-[14px] text-muted-light mt-1">
                  Available 24/7 for emergencies
                </p>
              </div>
            </div>

            {/* Block 2 — Visit Us */}
            <div className="contact-block flex gap-4" style={{ opacity: 0 }}>
              <div
                className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.08)' }}
              >
                <MapPin size={32} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-space font-semibold text-[18px] text-navy-950">
                  Our Address
                </h3>
                <p className="font-sans text-[16px] text-navy-950 mt-1">
                  12 Holberton Gardens, London NW10 6BA, United Kingdom
                </p>
                <p className="font-sans text-[14px] text-muted-light mt-1">
                  Kensal Green, North West London
                </p>
              </div>
            </div>

            {/* Block 3 — Hours */}
            <div className="contact-block flex gap-4" style={{ opacity: 0 }}>
              <div
                className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.08)' }}
              >
                <Clock size={32} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-space font-semibold text-[18px] text-navy-950">
                  Working Hours
                </h3>
                <p className="font-sans font-medium text-[16px] text-navy-950 mt-1">
                  Open 24 Hours
                </p>
                <p className="font-sans text-[14px] text-muted-light mt-1">
                  7 days a week, including bank holidays
                </p>
              </div>
            </div>

            {/* Block 4 — Areas */}
            <div className="contact-block flex gap-4" style={{ opacity: 0 }}>
              <div
                className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.08)' }}
              >
                <Globe size={32} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-space font-semibold text-[18px] text-navy-950">
                  Areas We Cover
                </h3>
                <p className="font-sans text-[15px] text-muted-light mt-1">
                  Kensal Green, NW10, Kensington, Chelsea, Westminster, Camden,
                  Islington, Hammersmith, and all Greater London boroughs.
                </p>
              </div>
            </div>

            {/* Block 5 — WhatsApp */}
            <div className="contact-block flex gap-4" style={{ opacity: 0 }}>
              <div
                className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.08)' }}
              >
                <MessageSquare size={32} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-space font-semibold text-[18px] text-navy-950">
                  WhatsApp
                </h3>
                <a
                  href="https://wa.me/447312256333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-sans font-medium text-[16px] text-navy-950 hover:text-amber-400 transition-colors duration-200 mt-1"
                >
                  +44 7312 256333
                </a>
                <p className="font-sans text-[14px] text-muted-light mt-1">
                  Message us anytime
                </p>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div
              ref={mapRef}
              className="contact-block rounded-2xl overflow-hidden"
              style={{
                border: '1px solid rgba(0,0,0,0.08)',
                opacity: 0,
              }}
            >
              <iframe
                title="Confirmation Data Ltd Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.7247500251184!2d-0.23434742346606807!3d51.54768497182477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876102e0eeca6a1%3A0x8e68c1b13fe818e3!2s12%20Holberton%20Gdns%2C%20London%20NW10%206BA!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                width="100%"
                height="280"
                style={{ border: 0, filter: 'grayscale(0.15)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 — Trust Signals                                    */}
      {/* ============================================================ */}
      <section style={{ background: '#FFFFFF', padding: '60px 0' }}>
        <div
          ref={trustRef}
          className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            {
              icon: <FileText size={32} className="text-amber-400" />,
              title: 'Free Quotes',
              text: 'No obligation estimates',
            },
            {
              icon: <Clock size={32} className="text-amber-400" />,
              title: '24/7 Availability',
              text: 'Emergency callouts anytime',
            },
            {
              icon: <ShieldCheck size={32} className="text-amber-400" />,
              title: 'Fully Certified',
              text: 'BS 7671 compliant',
            },
            {
              icon: <MapPin size={32} className="text-amber-400" />,
              title: 'All London Areas',
              text: 'Greater London coverage',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="trust-item flex flex-col items-center text-center"
              style={{ opacity: 0 }}
            >
              <div className="mb-3">{item.icon}</div>
              <h4 className="font-space font-semibold text-[16px] text-navy-950">
                {item.title}
              </h4>
              <p className="font-sans text-[14px] text-muted-light mt-1">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 — Final CTA                                        */}
      {/* ============================================================ */}
      <section
        ref={ctaRef}
        className="relative"
        style={{
          background: '#0F1D32',
          padding: '80px 0',
        }}
      >
        {/* Radial amber glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(251,191,36,0.04) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h2
            className="cta-item font-space font-bold text-white"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              opacity: 0,
            }}
          >
            Prefer to Call?
          </h2>
          <a
            href="tel:+447312256333"
            className="cta-item font-space font-bold text-amber-400 hover:text-amber-300 transition-colors duration-200 mt-3"
            style={{
              fontSize: 'clamp(32px, 5vw, 64px)',
              opacity: 0,
            }}
          >
            07312 256333
          </a>
          <p
            className="cta-item font-sans text-[16px] text-muted mt-3"
            style={{ opacity: 0 }}
          >
            Save this number — we're here whenever you need us.
          </p>
          <a
            href="https://wa.me/447312256333"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-item mt-4 inline-flex items-center gap-2 font-sans text-[15px] text-amber-400 hover:text-amber-300 transition-colors duration-200"
            style={{ opacity: 0 }}
          >
            <MessageSquare size={18} />
            Or message us on WhatsApp
          </a>
        </div>
      </section>

      {/* ============================================================ */}
      {/* Success Modal                                                 */}
      {/* ============================================================ */}
      {submitted && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          style={{ background: 'rgba(10,22,40,0.75)', backdropFilter: 'blur(4px)' }}
          onClick={closeModal}
        >
          <div
            className="bg-navy-800 rounded-2xl p-8 md:p-12 max-w-[440px] w-full text-center relative"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-muted hover:text-white transition-colors duration-200"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
            <div className="flex justify-center mb-5">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(251,191,36,0.12)' }}
              >
                <CheckCircle size={36} className="text-amber-400" />
              </div>
            </div>
            <h3
              className="font-space font-bold text-white mb-2"
              style={{ fontSize: 'clamp(20px, 2vw, 28px)' }}
            >
              Thank You!
            </h3>
            <p className="font-sans text-[15px] text-muted leading-relaxed mb-6">
              We'll be in touch within 24 hours. For urgent matters, please call
              us directly.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+447312256333"
                className="inline-flex items-center justify-center gap-2 h-[48px] rounded-full bg-amber-400 text-navy-950 font-sans font-semibold text-[15px] transition-all duration-300 hover:bg-amber-300 hover:scale-[1.02]"
              >
                <Phone size={18} />
                Call 07312 256333
              </a>
              <a
                href="https://wa.me/447312256333"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-[48px] rounded-full border border-amber-400 text-amber-400 font-sans font-semibold text-[15px] transition-all duration-300 hover:bg-amber-400 hover:text-navy-950"
              >
                <MessageSquare size={18} />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

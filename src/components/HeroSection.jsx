import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Code2, Github, Linkedin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ScrollRotatingStackBadge from './ScrollRotatingStackBadge';

const HERO_KPIS = [
  { value: '7.35', label: 'B.Tech CSE CGPA (2026)' },
  { value: '3', label: 'Featured Projects' },
  { value: '4', label: 'Verified Certifications' },
];

const DYNAMIC_LINES = [
  'Building Full-Stack Web Applications & Data Solutions',
  'Django REST Framework · React.js · PostgreSQL',
  'Full Stack Developer Intern @ Infosys Limited',
];

const HEX_ROWS = [
  {
    offset: false,
    items: [
      { id: 'react', label: 'React.js' },
      { id: 'django', label: 'Django' },
      { id: 'python', label: 'Python' },
    ],
  },
  {
    offset: true,
    items: [
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'cpp', label: 'C++' },
      { id: 'javascript', label: 'JavaScript' },
    ],
  },
  {
    offset: false,
    items: [
      { id: 'pandas-numpy', label: 'Pandas' },
      { id: 'gemini', label: 'Gemini AI' },
      { id: 'git', label: 'Git' },
    ],
  },
];

const CREDENTIALS = [
  'Infosys Limited',
  'Medicaps University',
  'Django & React.js',
  'Data Analytics',
];

export default function HeroSection() {
  const [lineIdx, setLineIdx] = useState(0);
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const dialParallaxY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLineIdx((prev) => (prev + 1) % DYNAMIC_LINES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" ref={heroRef}>
      {/* Cream Editorial Display Header with Parallax Circular Tick-Dial Backdrop */}
      <div className="container-editorial hero-header-cream">
        <motion.svg
          className="hero-dial-bg"
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { y: dialParallaxY, x: '-50%' }}
        >
          <g className="dial-spin">
            <circle
              cx="200"
              cy="200"
              r="168"
              stroke="#DFD2AC"
              strokeWidth="1.2"
              strokeDasharray="2 7"
            />
            <circle
              cx="200"
              cy="200"
              r="182"
              stroke="#C9B57D"
              strokeWidth="1.5"
              strokeDasharray="1 18"
            />
            <circle cx="322" cy="316" r="5" stroke="#8F7430" strokeWidth="1.5" fill="#FAF5E4" />
          </g>
        </motion.svg>

        <h1 className="hero-wordmark" aria-label="HARSH MANDLOI">
          <span style={{ display: 'inline-flex', overflow: 'hidden', verticalAlign: 'bottom' }}>
            <motion.span
              initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'inline-block' }}
            >
              HARSH
            </motion.span>
          </span>{' '}
          <span style={{ display: 'inline-flex', overflow: 'hidden', verticalAlign: 'bottom' }}>
            <motion.span
              initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'inline-block' }}
            >
              MANDLOI
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="hero-tagline"
          style={{ minHeight: '2rem' }}
          aria-live="polite"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={DYNAMIC_LINES[lineIdx]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {DYNAMIC_LINES[lineIdx]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Off-White Yellow Hero Band */}
      <div className="crimson-band">
        <div className="container-editorial crimson-grid">
          {/* Left Column: Staggered KPIs, Headline, Description, Pill CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-kpis">
              {HERO_KPIS.map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="kpi-num">{kpi.value}</div>
                  <div className="kpi-label">{kpi.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="eyebrow-white">FULL-STACK DEVELOPER</div>
            <h2 className="hero-subhead">
              Building Modern Web Applications &amp; Data-Driven Solutions.
            </h2>
            <p className="hero-desc">
              Developing scalable RESTful APIs, responsive React.js interfaces, and analytical workflows using Python, Django REST Framework, PostgreSQL, and C++.
            </p>

            <div className="hero-btn-group">
              <a href="#contact" className="btn-cream">
                <span>Hire Me</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#projects" className="btn-crimson-outline">
                <span>See My Work</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Center Column: Overlapping Editorial Identity Card with Parallax Lift */}
          <motion.div
            className="hero-centerpiece"
            style={shouldReduceMotion ? undefined : { y: cardParallaxY }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem',
              }}
            >
              <span className="centerpiece-pill">
                <span className="live-dot" aria-hidden="true" />
                <span>Open to 2026 SDE Roles</span>
              </span>
              <Terminal size={16} style={{ color: '#8F7430' }} aria-hidden="true" />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #F4EACF, #E3D09A)',
                  border: '1px solid #CEBE8E',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: '#1C1B17',
                }}
              >
                HM
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#1C1B17' }}>{PROFILE.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#787366' }}>{PROFILE.location}</div>
              </div>
            </div>

            <div
              style={{
                background: '#FAF5E4',
                border: '1px solid #E3D6B0',
                borderRadius: '0.85rem',
                padding: '0.85rem 1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                lineHeight: 1.6,
                color: '#1C1B17',
                marginBottom: '1rem',
              }}
            >
              <div>
                <span style={{ color: '#8F7430', fontWeight: 600 }}>const</span> developer = {'{'}
              </div>
              <div style={{ paddingLeft: '0.85rem' }}>
                stack: [<span style={{ color: '#5A4A1C' }}>&apos;React&apos;</span>,{' '}
                <span style={{ color: '#5A4A1C' }}>&apos;Django&apos;</span>,{' '}
                <span style={{ color: '#5A4A1C' }}>&apos;PostgreSQL&apos;</span>],
              </div>
              <div style={{ paddingLeft: '0.85rem' }}>
                intern: <span style={{ color: '#15803D' }}>&apos;Infosys Limited&apos;</span>,
              </div>
              <div style={{ paddingLeft: '0.85rem' }}>
                degree: <span style={{ color: '#4A473E' }}>&apos;B.Tech CSE 2026&apos;</span>,
              </div>
              <div>{'}'};</div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.78rem',
                color: '#787366',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Code2 size={14} aria-hidden="true" />
                Python · C++ · SQL
              </span>
              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <a
                  href={PROFILE.github.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Harsh Mandloi GitHub"
                  style={{ color: '#1C1B17' }}
                >
                  <Github size={16} />
                </a>
                <a
                  href={PROFILE.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Harsh Mandloi LinkedIn"
                  style={{ color: '#1C1B17' }}
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Floating 3-Row Staggered Hexagon Tech Honeycomb */}
          <motion.div
            className="hex-honeycomb"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
            transition={{ duration: 0.55 }}
            aria-label="Core Technologies Honeycomb"
          >
            {HEX_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className={`hex-row ${row.offset ? 'offset' : ''}`}>
                {row.items.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href="#skills"
                    className="hex-tile"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [0, rowIdx % 2 === 0 ? -4 : 4, 0] }
                    }
                    whileHover={{ y: -6, scale: 1.07 }}
                    transition={{
                      y: {
                        duration: 3.6 + idx * 0.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      opacity: { duration: 0.35, delay: (rowIdx * 3 + idx) * 0.04 },
                      scale: { type: 'spring', stiffness: 320, damping: 22 },
                    }}
                  >
                    <ScrollRotatingStackBadge
                      id={item.id}
                      size={44}
                      iconSize={22}
                      index={rowIdx * 3 + idx}
                    />
                    <span className="hex-label">{item.label}</span>
                  </motion.a>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Professional Credentials Strip (Bidirectional Scroll Reveal) */}
      <div className="container-editorial cred-strip">
        <motion.div
          className="cred-heading-line"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
          transition={{ duration: 0.4 }}
        >
          <span className="cred-line" aria-hidden="true" />
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
            }}
          >
            EXPERIENCE &amp; CREDENTIALS
          </span>
          <span className="cred-line" aria-hidden="true" />
        </motion.div>

        <div className="cred-logos">
          {CREDENTIALS.map((cred, idx) => (
            <motion.span
              key={cred}
              className="cred-wordmark"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 0.9, y: 0 }}
              viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
              transition={{ duration: 0.35, delay: idx * 0.07 }}
            >
              {cred}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

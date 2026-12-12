import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import BentoCard from './BentoCard';
import { BENTO_STATS, PROFILE } from '../data/portfolioData';

const DYNAMIC_ROLES = [
  'Full-Stack Web Developer (React + Django)',
  'REST API & PostgreSQL Architect',
  'Python & Data Analytics Builder',
  'B.Tech CSE Undergraduate (2022–2026)',
];

const ORBIT_NODES = [
  { name: 'React.js', tag: 'Frontend', color: 'var(--accent-cyan)' },
  { name: 'Django DRF', tag: 'Backend', color: 'var(--accent-violet)' },
  { name: 'PostgreSQL', tag: 'Database', color: 'var(--accent-emerald)' },
  { name: 'Python / C++', tag: 'Core DSA', color: 'var(--accent-amber)' },
  { name: 'Gemini API', tag: 'AI Flows', color: 'var(--accent-cyan)' },
  { name: 'Pandas / SQL', tag: 'Analytics', color: 'var(--accent-violet)' },
];

const ACCENT_MAP = {
  cyan: 'var(--accent-cyan)',
  violet: 'var(--accent-violet)',
  emerald: 'var(--accent-emerald)',
  amber: 'var(--accent-amber)',
};

export default function HeroBento() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % DYNAMIC_ROLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="overview" className="hero-section">
      <div className="hero-bento-grid">
        {/* Main Hero Bento Card */}
        <BentoCard className="hero-main-card" delay={0}>
          <div style={{ display: 'grid', gap: '1.1rem' }}>
            <div className="status-badge">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <div>
              <h1 className="hero-title">
                Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
              </h1>
            </div>

            <div className="dynamic-role-line" aria-live="polite">
              <Terminal size={17} aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={DYNAMIC_ROLES[roleIdx]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {DYNAMIC_ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="hero-summary">{PROFILE.summary}</p>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary">
                <span>Explore Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Harsh_Mandloi_Resume.pdf"
                className="btn-secondary"
              >
                <FileDown size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1rem',
                color: 'var(--text-muted)',
                fontSize: '0.86rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={14} aria-hidden="true" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.github.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </BentoCard>

        {/* Interactive Stack Pulse Card */}
        <BentoCard className="hero-radar-card" delay={0.08}>
          <div>
            <div className="section-eyebrow" style={{ marginBottom: '0.35rem' }}>
              <Sparkles size={14} aria-hidden="true" />
              <span>Core Architecture</span>
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Full-Stack &amp; Data Matrix
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              End-to-end engineering from React interfaces to Django REST APIs and PostgreSQL.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.65rem',
            }}
          >
            {ORBIT_NODES.map((node, index) => (
              <motion.a
                key={node.name}
                href="#tech-stack"
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                style={{
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: '0.2rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    textTransform: 'uppercase',
                    color: node.color,
                    fontWeight: 600,
                  }}
                >
                  0{index + 1} · {node.tag}
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{node.name}</span>
              </motion.a>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '0.85rem',
            }}
          >
            <span>Languages: {PROFILE.languages.join(' · ')}</span>
            <a href="#tech-stack" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
              Explore all →
            </a>
          </div>
        </BentoCard>

        {/* 4 Animated Metric Bento Tiles */}
        {BENTO_STATS.map((stat, idx) => (
          <BentoCard
            key={stat.id}
            className="stat-bento-card"
            delay={0.12 + idx * 0.05}
            whileHover={{ y: -4 }}
          >
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value" style={{ color: ACCENT_MAP[stat.accent] }}>
              {stat.value}
            </span>
            <span className="stat-sub">{stat.sub}</span>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}

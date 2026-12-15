import { motion, useReducedMotion } from 'framer-motion';
import { Database, Layers, Lock, Server } from 'lucide-react';
import { SectionHeadingReveal } from './ScrollPrimitives';

const ARCH_LAYERS = [
  { icon: Layers, label: 'React.js Interface', detail: 'Modular UI & Responsive State' },
  { icon: Server, label: 'Django REST APIs', detail: 'Scalable Endpoints & Logic' },
  { icon: Lock, label: 'JWT Authentication', detail: 'Role Access & Session Security' },
  { icon: Database, label: 'PostgreSQL & Analytics', detail: 'Indexed Storage & Insights' },
];

const PILLARS = [
  'Full-Stack Development',
  'Django & REST APIs',
  'Infosys Internship',
  'Data Analytics & DSA',
];

export default function ApproachSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="container-editorial approach-section"
      aria-label="Engineering Approach"
      style={{ overflow: 'hidden' }}
    >
      <SectionHeadingReveal align="center">
        <h2 className="editorial-title">
          Engineering for <span className="serif-italic-crimson">impact.</span>
        </h2>
      </SectionHeadingReveal>

      <div className="approach-grid">
        {/* Top-Left Callout: Sliding Text + Animated SVG Connector */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ justifySelf: 'end', textAlign: 'right', maxWidth: '300px' }}
        >
          <div style={{ fontSize: '0.88rem', color: 'var(--ink-body)' }}>Full-Stack &amp;</div>
          <h3 style={{ fontSize: '1.55rem', fontWeight: 500, letterSpacing: '-0.02em' }}>
            Data Systems
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.3rem' }}>
            Python, Django DRF, React.js, PostgreSQL · Pandas, SQL
          </p>

          <svg
            className="approach-connector-svg"
            width="130"
            height="34"
            viewBox="0 0 130 34"
            fill="none"
            style={{ marginTop: '0.75rem', marginLeft: 'auto', display: 'block' }}
            aria-hidden="true"
          >
            <motion.path
              d="M2 6H62C70 6 70 28 78 28H126"
              stroke="#B89F5D"
              strokeWidth="1.35"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
            <circle cx="126" cy="28" r="2.5" fill="#8F7430" />
          </svg>
        </motion.div>

        {/* Center Editorial Blueprint Card: Scale & Fade Reveal */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.22 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: 'linear-gradient(145deg, #FAF5E4 0%, #F4EACF 100%)',
            color: '#1C1B17',
            borderRadius: '1.35rem',
            padding: '1.65rem',
            border: '1px solid #E3D6B0',
            boxShadow: '0 24px 48px -20px rgba(90,75,35,0.14)',
            display: 'grid',
            gap: '0.75rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              color: '#787366',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            <span>System Blueprint</span>
            <span style={{ color: '#8F7430', fontWeight: 600 }}>Full-Stack</span>
          </div>

          {ARCH_LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                whileHover={{ x: 4 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '0.8rem',
                  background: '#FFFFFF',
                  border: '1px solid #E3D6B0',
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '9999px',
                    background: '#FAF5E4',
                    border: '1px solid #D9CA9E',
                    color: '#8F7430',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={16} aria-hidden="true" />
                </div>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                    0{idx + 1}. {layer.label}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#6B6556' }}>{layer.detail}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom-Right Callout: Sliding Text + Animated SVG Connector */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: '300px' }}
        >
          <svg
            className="approach-connector-svg"
            width="130"
            height="34"
            viewBox="0 0 130 34"
            fill="none"
            style={{ marginBottom: '0.75rem', display: 'block' }}
            aria-hidden="true"
          >
            <circle cx="4" cy="6" r="2.5" fill="#8F7430" />
            <motion.path
              d="M4 6H58C66 6 66 28 74 28H128"
              stroke="#B89F5D"
              strokeWidth="1.35"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          </svg>

          <h3 style={{ fontSize: '1.35rem', fontWeight: 500, marginBottom: '0.45rem' }}>
            Approach
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-body)', lineHeight: 1.6 }}>
            I build scalable full-stack web applications, secure backend APIs, and data-driven workflows designed for real-world reliability and clarity.
          </p>
        </motion.div>
      </div>

      <div className="approach-pillar-strip">
        {PILLARS.map((pillar, idx) => (
          <motion.span
            key={pillar}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
          >
            {pillar}
          </motion.span>
        ))}
      </div>
    </section>
  );
}

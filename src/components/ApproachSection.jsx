import { motion } from 'framer-motion';
import { Database, Layers, Lock, Server } from 'lucide-react';

const ARCH_LAYERS = [
  { icon: Layers, label: 'React.js Interface', detail: 'Modular UI & Responsive State' },
  { icon: Server, label: 'Django REST APIs', detail: 'Scalable Endpoints & Logic' },
  { icon: Lock, label: 'JWT Authentication', detail: 'Role Access & Session Security' },
  { icon: Database, label: 'PostgreSQL & Analytics', detail: 'Indexed Storage & Insights' },
];

export default function ApproachSection() {
  return (
    <section className="container-editorial approach-section" aria-label="Engineering Approach">
      <div style={{ textAlign: 'center' }}>
        <h2 className="editorial-title">
          Engineering for <span className="serif-italic-crimson">impact.</span>
        </h2>
      </div>

      <div className="approach-grid">
        {/* Top-Left Callout with Stepped Warm-Sand SVG Connector */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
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
            width="130"
            height="34"
            viewBox="0 0 130 34"
            fill="none"
            style={{ marginTop: '0.75rem', marginLeft: 'auto', display: 'block' }}
            aria-hidden="true"
          >
            <path
              d="M2 6H62C70 6 70 28 78 28H126"
              stroke="#B89F5D"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <circle cx="126" cy="28" r="2.5" fill="#8F7430" />
          </svg>
        </motion.div>

        {/* Center Editorial Off-White Yellow Blueprint Module */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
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
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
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

        {/* Bottom-Right Callout with Stepped Warm-Sand SVG Connector */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          style={{ maxWidth: '300px' }}
        >
          <svg
            width="130"
            height="34"
            viewBox="0 0 130 34"
            fill="none"
            style={{ marginBottom: '0.75rem', display: 'block' }}
            aria-hidden="true"
          >
            <circle cx="4" cy="6" r="2.5" fill="#8F7430" />
            <path
              d="M4 6H58C66 6 66 28 74 28H128"
              stroke="#B89F5D"
              strokeWidth="1.35"
              strokeLinecap="round"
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
        <span>Full-Stack Development</span>
        <span>Django &amp; REST APIs</span>
        <span>Infosys Internship</span>
        <span>Data Analytics &amp; DSA</span>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function ExperienceSection() {
  const item = EXPERIENCE[0];

  return (
    <section id="experience" className="container-editorial journey-section">
      <div>
        <div className="editorial-eyebrow">EXPERIENCE</div>
        <h2 className="editorial-title">
          Professional <span className="serif-italic-crimson">Journey</span>
        </h2>
      </div>

      <div className="journey-list">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="journey-row"
        >
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'var(--ink-muted)',
                }}
              >
                {item.period}
              </span>
              <span className="status-pill-light">
                <span className="live-dot" style={{ width: '6px', height: '6px' }} aria-hidden="true" />
                INTERNSHIP
              </span>
            </div>

            <h3 style={{ marginTop: '0.55rem', fontSize: '1.22rem', fontWeight: 600 }}>
              {item.role}
            </h3>
            <p style={{ marginTop: '0.2rem', fontSize: '0.88rem', color: 'var(--ink-body)' }}>
              {item.company}, {item.location}
            </p>
            <p
              style={{
                marginTop: '0.45rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#8F7430',
              }}
            >
              Project: {item.projectTitle}
            </p>

            {item.repoUrl && (
              <div style={{ marginTop: '0.65rem' }}>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.38rem',
                    padding: '0.34rem 0.82rem',
                    borderRadius: '999px',
                    background: '#FAF5E4',
                    border: '1px solid #D9CA9E',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: '#1C1B17',
                  }}
                >
                  <Github size={13} aria-hidden="true" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={13} color="#8F7430" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div>
            <ul className="editorial-bullets">
              {item.highlights.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.1rem' }}>
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: '0.22rem 0.65rem',
                    borderRadius: '999px',
                    background: '#FAF5E4',
                    border: '1px solid #E3D6B0',
                    fontSize: '0.74rem',
                    color: 'var(--ink-body)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

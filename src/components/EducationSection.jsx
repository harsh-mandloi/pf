import { motion, useReducedMotion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { SectionHeadingReveal } from './ScrollPrimitives';

export default function EducationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="container-editorial journey-section">
      <SectionHeadingReveal eyebrow="EDUCATION">
        <h2 className="editorial-title">
          Academic <span className="serif-italic-crimson">Foundation</span>
        </h2>
      </SectionHeadingReveal>

      <div className="journey-list">
        {EDUCATION.map((edu, idx) => (
          <motion.article
            key={edu.id}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
            transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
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
                  {edu.period}
                </span>
                <span className="status-pill-light">{edu.status}</span>
              </div>

              <h3 style={{ marginTop: '0.55rem', fontSize: '1.2rem', fontWeight: 600 }}>
                {edu.degree}
              </h3>
              <p style={{ marginTop: '0.2rem', fontSize: '0.88rem', color: 'var(--ink-body)' }}>
                {edu.institution} · {edu.location}
              </p>

              {edu.id === 'btech' && (
                <div style={{ marginTop: '0.75rem' }}>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#8F7430',
                    }}
                  >
                    {edu.score}
                  </div>
                  <div className="gpa-track" aria-label="CGPA 7.35 out of 10">
                    <motion.div
                      className="gpa-fill"
                      initial={shouldReduceMotion ? { width: '73.5%' } : { width: 0 }}
                      whileInView={{ width: '73.5%' }}
                      viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'var(--ink-muted)',
                  marginBottom: '0.65rem',
                }}
              >
                Focus &amp; Coursework
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {edu.coursework.map((course, cIdx) => (
                  <motion.span
                    key={course}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                    transition={{ duration: 0.25, delay: cIdx * 0.04 }}
                    style={{
                      padding: '0.28rem 0.75rem',
                      borderRadius: '999px',
                      background: '#FAF5E4',
                      border: '1px solid #E3D6B0',
                      fontSize: '0.8rem',
                      color: 'var(--ink-body)',
                    }}
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Certifications Strip */}
      <div style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: '1px solid #EAE0C2' }}>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
          transition={{ duration: 0.35 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}
        >
          <Award size={18} color="#8F7430" aria-hidden="true" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Verified Certifications</h3>
        </motion.div>

        <div className="cert-grid-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="cert-row-card"
            >
              <ShieldCheck size={18} color="#8F7430" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{cert.title}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{cert.area}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

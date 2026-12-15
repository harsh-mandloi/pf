import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, Github } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeadingReveal } from './ScrollPrimitives';

export default function ExperienceSection() {
  const item = EXPERIENCE[0];
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="container-editorial journey-section"
      style={{ overflow: 'hidden' }}
    >
      <SectionHeadingReveal eyebrow="EXPERIENCE">
        <h2 className="editorial-title">
          Professional <span className="serif-italic-crimson">Journey</span>
        </h2>
      </SectionHeadingReveal>

      <div className="journey-list" style={{ position: 'relative' }}>
        <article className="journey-row">
          {/* Left Timeline Node: Slides in from left */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', paddingLeft: '1.15rem' }}
          >
            {/* Animated Vertical Timeline Accent */}
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                left: 0,
                top: '0.25rem',
                bottom: '0.25rem',
                width: '2px',
                transformOrigin: 'top',
                background: 'linear-gradient(180deg, #8F7430, #E3D6B0)',
                borderRadius: '999px',
              }}
            />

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

            {(item.repoUrl || item.certificateUrl) && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.65rem' }}>
                {item.repoUrl && (
                  <motion.a
                    whileHover={{ y: -2 }}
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
                  </motion.a>
                )}

                {item.certificateUrl && (
                  <motion.a
                    whileHover={{ y: -2 }}
                    href={item.certificateUrl}
                    download={item.certificateDownloadName}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.38rem',
                      padding: '0.34rem 0.82rem',
                      borderRadius: '999px',
                      background: '#FFFFFF',
                      border: '1px solid #C9B57D',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      color: '#1C1B17',
                    }}
                  >
                    <Download size={13} color="#8F7430" aria-hidden="true" />
                    <span>Download Certificate</span>
                  </motion.a>
                )}
              </div>
            )}
          </motion.div>

          {/* Right Highlights: Slides in from alternating directions */}
          <div>
            <ul className="editorial-bullets">
              {item.highlights.map((bullet, idx) => (
                <motion.li
                  key={bullet}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, x: idx % 2 === 0 ? 28 : -20 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {bullet}
                </motion.li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.1rem' }}>
              {item.stack.map((tech, idx) => (
                <motion.span
                  key={tech}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                  transition={{ duration: 0.25, delay: idx * 0.035 }}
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
                </motion.span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

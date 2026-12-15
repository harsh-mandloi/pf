import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CORE_CONCEPTS, TECH_CATEGORIES, TECH_STACKS } from '../data/portfolioData';
import ScrollRotatingStackBadge from './ScrollRotatingStackBadge';
import { SectionHeadingReveal, TiltCard } from './ScrollPrimitives';

const DOMAIN_BARS = [
  { label: 'Python, Django & REST APIs', pct: 90 },
  { label: 'React.js, HTML5, CSS3 & JavaScript', pct: 86 },
  { label: 'PostgreSQL, MySQL & SQL Querying', pct: 84 },
  { label: 'Data Analytics (Pandas, NumPy, Tableau)', pct: 80 },
];

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  const specialized = TECH_STACKS.filter((item) =>
    ['python', 'cpp', 'c', 'sql', 'django', 'postgresql', 'pandas-numpy', 'gemini'].includes(
      item.id
    )
  );

  const filteredStacks =
    activeCategory === 'all'
      ? TECH_STACKS
      : TECH_STACKS.filter((item) => item.category === activeCategory);

  return (
    <section id="skills" className="container-editorial skills-section" aria-label="Technical Skills">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.25rem',
          marginBottom: '2.5rem',
        }}
      >
        <SectionHeadingReveal eyebrow="TECHNICAL ARSENAL">
          <h2 className="editorial-title">
            Skills &amp; <span className="serif-italic-crimson">Tech Stack</span>
          </h2>
        </SectionHeadingReveal>

        <div className="editorial-tabs" role="tablist" aria-label="Filter skills by category">
          {TECH_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-active={isActive}
                className="editorial-tab"
                onClick={() => setActiveCategory(category.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-pill"
                    className="editorial-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Specialized Strip (when viewing All) */}
      {activeCategory === 'all' && (
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="editorial-eyebrow" style={{ marginBottom: '0.25rem' }}>
            SPECIALIZED
          </div>
          <div className="skills-grid-8">
            {specialized.map((tech, idx) => (
              <TiltCard
                key={`spec-${tech.id}`}
                maxTilt={8}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
                className="skill-cell"
                title={tech.summary}
              >
                <ScrollRotatingStackBadge id={tech.id} size={48} iconSize={24} index={idx} />
                <span className="skill-cell-name">{tech.name}</span>
              </TiltCard>
            ))}
          </div>
        </div>
      )}

      {/* Core / Filtered Stack 8-Column Grid with Circular Scroll-Rotating Boundaries & Subtle 3D Tilt */}
      <div>
        <div className="editorial-eyebrow" style={{ marginBottom: '0.25rem' }}>
          {activeCategory === 'all'
            ? 'CORE STACK'
            : TECH_CATEGORIES.find((c) => c.id === activeCategory)?.label}
        </div>
        <motion.div layout className="skills-grid-8">
          <AnimatePresence mode="popLayout">
            {filteredStacks.map((tech, idx) => (
              <TiltCard
                key={tech.id}
                maxTilt={8}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 14 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.3) }}
                className="skill-cell"
                title={tech.summary}
              >
                <ScrollRotatingStackBadge id={tech.id} size={48} iconSize={24} index={idx} />
                <span className="skill-cell-name">{tech.name}</span>
              </TiltCard>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Domain Strength Bars (animate when scrolled into view) */}
      <div
        style={{
          marginTop: '3.25rem',
          padding: '1.5rem',
          borderRadius: '1rem',
          background: '#FAF5E4',
          border: '1px solid #E3D6B0',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1.1rem 1.75rem',
        }}
      >
        {DOMAIN_BARS.map((bar, idx) => (
          <div key={bar.label}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--ink-dark)',
                marginBottom: '0.4rem',
              }}
            >
              <span>{bar.label}</span>
              <span style={{ color: '#8F7430' }}>{bar.pct}%</span>
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: '999px',
                background: '#FFFFFF',
                border: '1px solid #E3D6B0',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={shouldReduceMotion ? { width: `${bar.pct}%` } : { width: 0 }}
                whileInView={{ width: `${bar.pct}%` }}
                viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
                transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: '100%',
                  borderRadius: '999px',
                  background: 'linear-gradient(90deg, #D9BA64, #8F7430)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Core Concepts Footnote */}
      <div
        style={{
          marginTop: '2.25rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid #EAE0C2',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.85rem',
        }}
      >
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            color: 'var(--ink-muted)',
          }}
        >
          CORE CONCEPTS
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {CORE_CONCEPTS.map((concept, idx) => (
            <motion.span
              key={concept}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              whileHover={{ y: -2 }}
              style={{
                padding: '0.25rem 0.7rem',
                borderRadius: '999px',
                background: '#FAF5E4',
                border: '1px solid #E3D6B0',
                fontSize: '0.76rem',
                color: 'var(--ink-body)',
              }}
            >
              {concept}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

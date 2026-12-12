import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CORE_CONCEPTS, TECH_CATEGORIES, TECH_STACKS } from '../data/portfolioData';
import ScrollRotatingStackBadge from './ScrollRotatingStackBadge';

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const specialized = TECH_STACKS.filter((item) =>
    ['python', 'cpp', 'typescript', 'sql', 'django', 'postgresql', 'pandas-numpy', 'gemini'].includes(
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
        <div>
          <div className="editorial-eyebrow">TECHNICAL ARSENAL</div>
          <h2 className="editorial-title">
            Skills &amp; <span className="serif-italic-crimson">Tech Stack</span>
          </h2>
        </div>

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
              <motion.div
                key={`spec-${tech.id}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: idx * 0.03 }}
                className="skill-cell"
                title={tech.summary}
              >
                <ScrollRotatingStackBadge id={tech.id} size={48} iconSize={24} index={idx} />
                <span className="skill-cell-name">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Core / Filtered Stack 8-Column Grid with Circular Scroll-Rotating Boundaries */}
      <div>
        <div className="editorial-eyebrow" style={{ marginBottom: '0.25rem' }}>
          {activeCategory === 'all'
            ? 'CORE STACK'
            : TECH_CATEGORIES.find((c) => c.id === activeCategory)?.label}
        </div>
        <motion.div layout className="skills-grid-8">
          <AnimatePresence mode="popLayout">
            {filteredStacks.map((tech, idx) => (
              <motion.div
                key={tech.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.22 }}
                className="skill-cell"
                title={tech.summary}
              >
                <ScrollRotatingStackBadge id={tech.id} size={48} iconSize={24} index={idx} />
                <span className="skill-cell-name">{tech.name}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Core Concepts Footnote */}
      <div
        style={{
          marginTop: '3rem',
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
          {CORE_CONCEPTS.map((concept) => (
            <span
              key={concept}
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
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

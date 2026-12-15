import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Bot, Eye, Github, ShieldCheck, Sparkles, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeadingReveal, TiltCard } from './ScrollPrimitives';

const FILTERS = ['All', 'Full-Stack & AI', 'React & Vision', 'Django & PostgreSQL'];

function ProjectMockupPreview({ projectId }) {
  if (projectId === 'teaching-assistance') {
    return (
      <div
        style={{
          height: '100%',
          background: 'linear-gradient(145deg, #0e1320, #161e31)',
          color: '#f8fafc',
          padding: '0.9rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontSize: '0.68rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Bot size={13} color="#38bdf8" /> Teaching Assistance AI
          </span>
          <span
            style={{
              padding: '0.15rem 0.5rem',
              borderRadius: '999px',
              background: 'rgba(16,185,129,0.2)',
              color: '#6ee7b7',
              fontSize: '0.6rem',
              fontWeight: 600,
            }}
          >
            ~90% Faster Prep
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '0.55rem',
              padding: '0.55rem',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ color: '#93c5fd', fontWeight: 600, marginBottom: '0.25rem' }}>
              Lesson Generator
            </div>
            <div style={{ color: '#cbd5e1', lineHeight: 1.35 }}>
              Auto-structured modules &amp; instant summary notes.
            </div>
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '0.55rem',
              padding: '0.55rem',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ color: '#c4b5fd', fontWeight: 600, marginBottom: '0.25rem' }}>
              Student Doubt Bot
            </div>
            <div style={{ color: '#cbd5e1', lineHeight: 1.35 }}>
              Real-time contextual Q&amp;A support panel.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', color: '#94a3b8', fontSize: '0.62rem' }}>
          <span>● Dual-Panel Dashboard</span>
          <span>● AI Summarization</span>
        </div>
      </div>
    );
  }

  if (projectId === 'deepfake-detector') {
    return (
      <div
        style={{
          height: '100%',
          background: 'linear-gradient(145deg, #FAF5E4 0%, #F4EACF 100%)',
          color: '#1C1B17',
          padding: '0.85rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontSize: '0.68rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              whiteSpace: 'nowrap',
            }}
          >
            <Eye size={13} color="#8F7430" /> Deepfake Detector
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.15rem 0.48rem',
              borderRadius: '999px',
              background: '#FFFFFF',
              border: '1px solid #D9CA9E',
              color: '#1C1B17',
              fontWeight: 600,
              fontSize: '0.55rem',
              whiteSpace: 'nowrap',
            }}
          >
            <Github size={10} /> deepfake-analysis
          </span>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: '0.86rem', lineHeight: 1.2 }}>
            Inspect every frame.
            <br />
            <span style={{ color: '#8F7430' }}>Flag altered media.</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem' }}>
          {[
            ['01', 'FACIAL', 'Motion Vectors'],
            ['02', 'LIP-SYNC', 'Audio Align'],
            ['03', 'LIGHTING', 'Blink & Tone'],
          ].map(([num, title, sub]) => (
            <div
              key={num}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E3D6B0',
                borderRadius: '0.45rem',
                padding: '0.4rem',
              }}
            >
              <div style={{ color: '#8F7430', fontWeight: 700, fontSize: '0.6rem' }}>
                {num} {title}
              </div>
              <div style={{ color: '#4A473E', fontSize: '0.58rem' }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        height: '100%',
        background: 'linear-gradient(135deg, #FAF5E4 0%, #F3E9CA 60%, #EFE2BF 100%)',
        color: '#1C1B17',
        padding: '0.9rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontSize: '0.68rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem' }}>
        <span
          style={{
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            whiteSpace: 'nowrap',
          }}
        >
          <ShieldCheck size={13} color="#8F7430" /> Pet Portal
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.15rem 0.48rem',
            borderRadius: '999px',
            background: '#FFFFFF',
            border: '1px solid #D9CA9E',
            fontSize: '0.55rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          <Github size={10} /> Pet_rescue_portal-infosys
        </span>
      </div>

      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '0.55rem',
          padding: '0.6rem',
          border: '1px solid #E3D6B0',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.61rem',
          lineHeight: 1.5,
          color: '#1C1B17',
        }}
      >
        <div>POST /api/rescues/ · 201 Created</div>
        <div style={{ color: '#15803D' }}>✓ JWT Access Verified · PostgreSQL Indexed</div>
        <div style={{ color: '#8F7430' }}>✓ Automated Rescue Alert Email Dispatched</div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.61rem', color: '#6B6556' }}>
        <span>Django DRF</span>
        <span>·</span>
        <span>PostgreSQL</span>
        <span>·</span>
        <span>Gemini API</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const filtered =
    selected === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selected);

  return (
    <section id="projects" className="container-editorial projects-section">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.25rem',
        }}
      >
        <SectionHeadingReveal eyebrow="WORK">
          <h2 className="editorial-title">
            Featured <span className="serif-italic-crimson">Projects</span>
          </h2>
        </SectionHeadingReveal>

        <div className="editorial-tabs" role="tablist" aria-label="Filter projects">
          {FILTERS.map((cat) => {
            const isActive = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-active={isActive}
                className="editorial-tab"
                onClick={() => setSelected(cat)}
              >
                {isActive && (
                  <motion.span
                    layoutId="proj-pill"
                    className="editorial-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <TiltCard
              key={project.id}
              maxTilt={5}
              layout
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="project-article"
              onClick={() => setActiveProject(project)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
            >
              <div className="project-preview-frame">
                <ProjectMockupPreview projectId={project.id} />
              </div>

              <div style={{ display: 'grid', gap: '0.4rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <h3 className="project-title">{project.title}</h3>
                  <ArrowUpRight size={16} style={{ color: '#8F7430' }} aria-hidden="true" />
                </div>
                <p className="project-desc">{project.summary}</p>
                <div className="project-meta">
                  {project.category} · {project.stack.join(', ')}
                </div>

                {project.repoUrl && (
                  <div style={{ paddingTop: '0.25rem' }}>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.38rem',
                        padding: '0.32rem 0.78rem',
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
            </TiltCard>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="editorial-modal-title"
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <div className="editorial-eyebrow" style={{ marginBottom: '0.35rem' }}>
                    {activeProject.category} · {activeProject.badge}
                  </div>
                  <h3 id="editorial-modal-title" style={{ fontSize: '1.55rem', fontWeight: 700 }}>
                    {activeProject.title}
                  </h3>
                  <p style={{ color: 'var(--ink-body)', fontSize: '0.92rem' }}>
                    {activeProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '999px',
                    border: '1px solid var(--border-strong)',
                    background: '#ffffff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              <div
                style={{
                  borderRadius: '0.9rem',
                  overflow: 'hidden',
                  border: '1px solid var(--border-hairline)',
                  height: '185px',
                  marginBottom: '1.25rem',
                }}
              >
                <ProjectMockupPreview projectId={activeProject.id} />
              </div>

              <p style={{ color: 'var(--ink-body)', marginBottom: '1rem', fontSize: '0.94rem' }}>
                {activeProject.summary}
              </p>

              <h4
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  marginBottom: '0.6rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Sparkles size={15} color="#8F7430" aria-hidden="true" />
                Implementation Highlights
              </h4>

              <ul className="editorial-bullets" style={{ marginBottom: '1.25rem' }}>
                {activeProject.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {activeProject.stack.map((tech) => (
                    <span key={tech} className="tech-pill-modal"
                      style={{
                        padding: '0.28rem 0.72rem',
                        borderRadius: '999px',
                        background: '#FAF5E4',
                        border: '1px solid #E3D6B0',
                        fontSize: '0.76rem',
                        fontWeight: 500,
                        color: 'var(--ink-body)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-obsidian"
                    style={{ padding: '0.52rem 1rem', fontSize: '0.8rem' }}
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>View on GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

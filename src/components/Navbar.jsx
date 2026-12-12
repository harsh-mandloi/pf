import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="top-notch-wrapper">
      <div className="top-hairline" style={{ position: 'relative', overflow: 'hidden' }}>
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #D9BA64, #8F7430)',
            transformOrigin: '0% 50%',
            scaleX,
          }}
        />
      </div>
      <div className="notch-center">
        <nav className="notch-nav" aria-label="Primary Navigation">
          <span className="notch-fillet-left" aria-hidden="true" />
          <span className="notch-fillet-right" aria-hidden="true" />

          <div className="notch-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="notch-link">
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="notch-mobile-trigger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            <span>Menu</span>
          </button>

          <span className="notch-divider" aria-hidden="true" />

          <a
            href={PROFILE.resumeUrl}
            download="Harsh_Mandloi_Resume.pdf"
            className="notch-resume-btn"
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              pointerEvents: 'auto',
              maxWidth: '300px',
              margin: '0.5rem auto 0',
              background: '#FAF5E4',
              color: '#1C1B17',
              border: '1px solid #E3D6B0',
              borderRadius: '1rem',
              padding: '0.75rem 1rem',
              display: 'grid',
              gap: '0.45rem',
              boxShadow: '0 18px 40px rgba(90,75,35,0.16)',
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="notch-link"
                style={{ padding: '0.35rem 0.25rem' }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

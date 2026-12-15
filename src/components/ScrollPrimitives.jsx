import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * Masked baseline text reveal that animates smoothly on scroll down & up,
 * with generous viewport margin so headings never get stuck invisible on mobile.
 */
export function SectionHeadingReveal({ eyebrow, children, align = 'left' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div style={{ textAlign: align }}>
      {eyebrow && (
        <motion.div
          className="editorial-eyebrow"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.div>
      )}
      <div style={{ overflow: 'hidden', paddingBottom: '0.12em' }}>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 'some', margin: '100px 0px 100px 0px' }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Zero-rerender pointer-driven 3D tilt wrapper for cards & skill cells.
 * Automatically disables 3D rotation if user prefers reduced motion.
 */
export function TiltCard({
  children,
  className = '',
  style = {},
  maxTilt = 6,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (event) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{
        transformPerspective: 900,
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </motion.div>
  );
}

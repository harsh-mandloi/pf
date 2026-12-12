import { motion } from 'framer-motion';

export default function BentoCard({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
  ...props
}) {
  const MotionTag = motion[Component] || motion.div;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <MotionTag
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className={`bento-card ${className}`}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

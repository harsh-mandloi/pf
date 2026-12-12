import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TechIcon } from './TechIcons';

export default function ScrollRotatingStackBadge({
  id,
  size = 48,
  iconSize = 24,
  index = 0,
}) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  // Alternate rotation direction slightly or offset by index for lively circular motion inside the boundary
  const direction = index % 2 === 0 ? 1 : -1;
  const rotate = useTransform(smoothProgress, [0, 1], [0, direction * 540]);
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, -direction * 360]);

  return (
    <div
      className="stack-circle-boundary"
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <motion.span
        className="stack-circle-track"
        style={{ rotate: ringRotate }}
        aria-hidden="true"
      />
      <motion.div
        className="stack-circle-rotor"
        style={{ rotate }}
      >
        <TechIcon id={id} size={iconSize} />
      </motion.div>
    </div>
  );
}

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: 'left' }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-accent/90"
    />
  );
}

export default ScrollProgress;

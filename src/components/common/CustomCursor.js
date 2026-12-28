import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const lastPos = useRef({ x: -100, y: -100 });
  const location = useLocation();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 32, stiffness: 320, mass: 0.4 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  // Immediately reset label on any route change
  useEffect(() => {
    setHoverLabel('');
    setIsPointer(false);
  }, [location.pathname]);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return undefined;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    function updateTarget(target) {
      if (!target || !target.closest) {
        setHoverLabel('');
        setIsPointer(false);
        return;
      }
      const labelled = target.closest('[data-cursor]');
      const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
      if (labelled) {
        setHoverLabel(labelled.getAttribute('data-cursor') || '');
        setIsPointer(true);
      } else {
        setHoverLabel('');
        setIsPointer(Boolean(interactive));
      }
    }

    function onMove(e) {
      lastPos.current = { x: e.clientX, y: e.clientY };
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
      updateTarget(e.target);
    }

    function refreshUnderPointer() {
      const { x, y } = lastPos.current;
      if (x < 0 || y < 0) return;
      const el = document.elementFromPoint(x, y);
      updateTarget(el);
    }

    function onClick() {
      // Re-evaluate after React commits state/route updates so labels never stick
      setHoverLabel('');
      setTimeout(refreshUnderPointer, 60);
    }

    function onLeave() {
      setIsVisible(false);
      setHoverLabel('');
      setIsPointer(false);
    }

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', refreshUnderPointer, { passive: true });
    window.addEventListener('click', onClick, true);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', refreshUnderPointer);
      window.removeEventListener('click', onClick, true);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Crisp center dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: isVisible && !hoverLabel ? 1 : 0,
          scale: isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent mix-blend-difference"
      />

      {/* Smooth trailing ring / action pill */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: hoverLabel ? 96 : isPointer ? 44 : 28,
          height: hoverLabel ? 30 : isPointer ? 44 : 28,
          marginLeft: hoverLabel ? -48 : isPointer ? -22 : -14,
          marginTop: hoverLabel ? -15 : isPointer ? -22 : -14,
          backgroundColor: hoverLabel
            ? 'rgba(198, 244, 50, 0.96)'
            : isPointer
              ? 'rgba(255, 255, 255, 0.06)'
              : 'rgba(255, 255, 255, 0)',
          borderColor: hoverLabel
            ? 'rgba(198, 244, 50, 1)'
            : isPointer
              ? 'rgba(198, 244, 50, 0.7)'
              : 'rgba(255, 255, 255, 0.25)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {hoverLabel ? (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#070709]">
            {hoverLabel}
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}

export default CustomCursor;

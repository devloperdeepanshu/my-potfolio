import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import siteConfig from '../../data/siteConfig';

function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(58), 140);
    const t2 = setTimeout(() => setProgress(89), 340);
    const t3 = setTimeout(() => setProgress(100), 540);
    const t4 = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 820);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070709] px-6 py-8 md:px-12"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            <span>{siteConfig.shortMark}.PORTFOLIO</span>
            <span>FULL-STACK ENGINEER</span>
          </div>

          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Initializing Experience
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-zinc-100 md:text-3xl">
                Web Apps, SaaS &amp; Custom Software
              </h2>
            </motion.div>

            <div className="font-display text-6xl font-medium tabular-nums leading-none text-zinc-100 md:text-8xl">
              {String(progress).padStart(2, '0')}
              <span className="text-accent">%</span>
            </div>
          </div>

          <div className="h-[1px] w-full overflow-hidden bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-accent"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Preloader;

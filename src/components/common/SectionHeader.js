import React from 'react';
import { motion } from 'framer-motion';
import RevealText from './RevealText';

function SectionHeader({ eyebrow, title, description, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400"
        >
          <span className="h-[1px] w-6 bg-accent" aria-hidden="true" />
          <span>{eyebrow}</span>
        </motion.div>
      ) : null}

      <RevealText
        as="h2"
        text={title}
        className="font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-zinc-50 sm:text-4xl lg:text-5xl"
      />

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-[15px] leading-relaxed text-zinc-400 sm:text-base"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}

export default SectionHeader;

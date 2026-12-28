import React from 'react';
import { motion } from 'framer-motion';

function RevealText({ text, className = '', delay = 0, as = 'h2', once = true }) {
  const words = text.split(' ');
  const MotionTag = motion[as] || motion.h2;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1 }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top pb-[0.06em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '105%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.6,
                  delay: delay + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

export default RevealText;

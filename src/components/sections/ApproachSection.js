import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import approachSteps from '../../data/approach';
import SectionHeader from '../common/SectionHeader';

function ApproachSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const lineScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      id="approach"
      ref={containerRef}
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Development Approach"
          title="A clear process from idea to working software."
          description="Predictable structure, direct collaboration, and careful verification—so founders and business owners always know what is being built and why."
        />

        {/* Animated Progress Track */}
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[23px] hidden h-[1px] bg-white/[0.08] lg:block" />
          <motion.div
            style={{ scaleX: lineScale, transformOrigin: 'left' }}
            className="absolute left-0 right-0 top-[23px] hidden h-[1px] bg-accent lg:block"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col"
              >
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/15 bg-[#070709] font-mono text-xs font-semibold text-accent">
                  {item.step}
                </div>

                <span className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  {item.subtitle}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ApproachSection;

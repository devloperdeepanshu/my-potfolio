import React from 'react';
import { motion } from 'framer-motion';
import expertiseGroups from '../../data/expertise';
import SectionHeader from '../common/SectionHeader';

function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative border-t border-white/[0.06] bg-[#0A0B0F]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Technical Expertise"
                title="Built across the full stack, without the fluff."
                description="Every technology listed here comes directly from working codebases—focused on reliable architectures, clean APIs, and responsive user experiences."
              />
              <div className="mt-8 rounded-sm border border-white/[0.07] bg-white/[0.02] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Engineering Philosophy
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Good software is measured by how smoothly a business runs on it—not by hype
                  frameworks or artificial skill-bar percentages. I choose pragmatic, maintainable
                  tools that fit the problem.
                </p>
              </div>
            </div>
          </div>

          {/* Right Capability Matrix */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {expertiseGroups.map((group, idx) => (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card flex flex-col justify-between rounded-sm p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <span className="font-mono text-xs text-accent">{group.index}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      Capability Group
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-medium text-zinc-100">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-sm border border-white/[0.08] bg-[#070709] px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 transition-colors duration-200 hover:border-accent/45 hover:text-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExpertiseSection;

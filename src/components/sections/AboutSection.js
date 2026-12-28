import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageSquare, ShieldCheck, Wrench, Zap } from 'lucide-react';
import siteConfig from '../../data/siteConfig';
import SectionHeader from '../common/SectionHeader';

const PRINCIPLES = [
  {
    icon: Zap,
    title: 'Independent & Hands-On',
    text: 'Work directly with the developer designing, coding, and shipping your product—no agency hand-offs or hidden layers.',
  },
  {
    icon: Wrench,
    title: 'Practical Build Experience',
    text: 'Focused on real-world workflows across hospitality, gaming lounges, service tracking, portals, and SaaS architecture.',
  },
  {
    icon: ShieldCheck,
    title: 'Business-Focused Solutions',
    text: 'Every feature exists to simplify operations, reduce manual mistakes, and make daily work faster for your team.',
  },
  {
    icon: MessageSquare,
    title: 'Clear, Direct Communication',
    text: 'Transparent milestone updates, honest technical trade-offs, and fast responsiveness across international time zones.',
  },
];

function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#0A0B0F]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative overflow-hidden rounded-sm border border-white/10 bg-[#0C0D12]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={siteConfig.profileImage}
                    alt={siteConfig.profileAlt}
                    onError={() => setImgFailed(true)}
                    className="portrait-grade h-full w-full object-cover object-[center_22%] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0C0D12] font-display text-4xl text-accent">
                    {siteConfig.initials}
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-transparent" />
              </div>

              <div className="border-t border-white/[0.07] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-medium text-zinc-100">
                      {siteConfig.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      {siteConfig.role}
                    </p>
                  </div>
                  <span className="rounded-sm border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase text-accent">
                    Remote Ready
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Highlights */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About Me"
              title="Solving real business problems through clean software."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 space-y-5 text-[15px] leading-[1.8] text-zinc-300 sm:text-base"
            >
              <p>
                I&apos;m an independent freelance developer passionate about building practical
                digital solutions. I work across frontend and backend development, transforming
                ideas into functional websites, applications, and business software.
              </p>
              <p className="text-zinc-400">
                Rather than building just another website, I focus on understanding how a business
                actually works—its daily bottlenecks, staff roles, customer touchpoints, and edge
                cases—and engineering custom software that makes those operations simpler, faster,
                and more reliable.
              </p>
            </motion.div>

            {/* Quick Authentic Positioning Checklist */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-300">
              {[
                'Independent Freelancer',
                'Custom-Built Solutions',
                'Full-Stack Ownership',
                'International Collaboration',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-accent" />
                  {item}
                </span>
              ))}
            </div>

            {/* 4 Pillars Grid */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-sm border border-white/[0.08] bg-[#0B0C11] p-5 transition-colors hover:border-white/20"
                >
                  <item.icon className="h-[18px] w-[18px] text-accent" strokeWidth={1.75} />
                  <h3 className="mt-3.5 font-display text-base font-medium text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

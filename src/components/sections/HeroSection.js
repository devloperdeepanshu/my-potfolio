import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, Layers, Terminal } from 'lucide-react';
import siteConfig from '../../data/siteConfig';
import MagneticButton from '../common/MagneticButton';

function HeroSection() {
  const sectionRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(35);
  const smoothMouseX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.5 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.5 });

  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${smoothMouseX}% ${smoothMouseY}%, rgba(198, 244, 50, 0.085), transparent 62%)`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const photoY = useTransform(smoothProgress, [0, 1], [0, 52]);
  const copyY = useTransform(smoothProgress, [0, 1], [0, 24]);

  function handleMouseMove(e) {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function scrollToSection(id) {
    const el = document.querySelector(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -16, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const headlineLines = ['I Build Digital', 'Products That Move', 'Businesses Forward.'];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32 lg:pt-36"
    >
      {/* Architectural Background Grid */}
      <div
        className="hero-grid-mask pointer-events-none absolute inset-0 bg-subtle-grid opacity-70"
        aria-hidden="true"
      />

      {/* Interactive Subtle Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
        aria-hidden="true"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] flex-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left: Positioning & Headline */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              {siteConfig.availability.available ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              ) : null}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  siteConfig.availability.available ? 'bg-accent' : 'bg-zinc-500'
                }`}
              />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200">
              {siteConfig.availability.label}
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="font-display text-[clamp(2.45rem,5.4vw,4.85rem)] font-medium leading-[1.03] tracking-[-0.035em] text-zinc-50">
            {headlineLines.map((line, idx) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.18 + idx * 0.085,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {idx === 2 ? (
                    <>
                      Businesses <span className="text-accent">Forward.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {siteConfig.hero.subheadline}
          </motion.p>

          {/* Role Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500"
          >
            <span>Web Applications</span>
            <span className="text-zinc-700">/</span>
            <span>SaaS Products</span>
            <span className="text-zinc-700">/</span>
            <span>Custom Business Software</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              dataCursor="TALK"
              className="rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold text-[#070709] transition-colors duration-200 hover:bg-[#d5ff56]"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
              className="rounded-sm border border-white/15 bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-zinc-100 backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.05]"
            >
              <span>{siteConfig.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-zinc-400" />
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right: Editorial Profile Portrait + Software Craft Visual */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:ml-auto lg:mr-0"
        >
          {/* Decorative Hairline Frame Accent */}
          <div
            className="pointer-events-none absolute -right-3 -top-3 hidden h-28 w-28 rounded-tr-sm border-r border-t border-accent/40 sm:block"
            aria-hidden="true"
          />

          <div className="group relative overflow-hidden rounded-sm border border-white/[0.12] bg-[#0D0E13] shadow-soft">
            {/* Portrait Aspect Container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={siteConfig.profileImage}
                  alt={siteConfig.profileAlt}
                  onError={() => setImgFailed(true)}
                  className="portrait-grade h-full w-full object-cover object-[center_20%] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0C0D12] p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] font-display text-2xl font-medium text-accent">
                    {siteConfig.initials}
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    Add profile.jpg in public/images
                  </p>
                </div>
              )}

              {/* Subtle Atmospheric Gradient Vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/25 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709]/35 via-transparent to-transparent" />

              {/* Top Corner Technical Label */}
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#070709]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md">
                  <Code2 className="h-3 w-3 text-accent" />
                  Independent Dev
                </span>
                <span className="rounded-sm border border-white/10 bg-[#070709]/65 px-2 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur-md">
                  MERN · SaaS
                </span>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {siteConfig.location}
                    </p>
                    <p className="mt-1 font-display text-lg font-medium text-zinc-100">
                      {siteConfig.name}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent backdrop-blur-md">
                    <Layers className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Animated Software Architecture Strip */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mt-4 rounded-sm border border-white/[0.12] bg-[#0C0D12]/95 p-3.5 shadow-soft backdrop-blur-xl sm:-ml-6 sm:mr-8"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-300">
                <Terminal className="h-3 w-3 text-accent" />
                <span>architecture.config.js</span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                Active
              </span>
            </div>
            <div className="mt-2.5 space-y-1 font-mono text-[10px] leading-relaxed text-zinc-400">
              <p>
                <span className="text-zinc-600">01</span>{' '}
                <span className="text-zinc-200">stack:</span>{' '}
                <span className="text-accent">'React · Node · Express · MongoDB'</span>
              </p>
              <p>
                <span className="text-zinc-600">02</span>{' '}
                <span className="text-zinc-200">focus:</span>{' '}
                <span className="text-zinc-300">'SaaS, Real-Time Apps &amp; Operations'</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator & Key Capabilities Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        className="relative z-10 mx-auto mt-14 flex w-full max-w-[1380px] items-center justify-between border-t border-white/[0.06] px-5 pt-6 sm:px-8 lg:px-12"
      >
        <div className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 sm:flex">
          <span>Full-Stack Builds</span>
          <span className="h-1 w-1 rounded-full bg-zinc-700" />
          <span>Multi-Tenant SaaS</span>
          <span className="h-1 w-1 rounded-full bg-zinc-700" />
          <span>Direct Client Communication</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('#projects')}
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-accent"
        >
          <span>Scroll to explore</span>
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1 transition-colors group-hover:border-accent/60">
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-accent"
            />
          </span>
        </button>
      </motion.div>
    </section>
  );
}

export default HeroSection;

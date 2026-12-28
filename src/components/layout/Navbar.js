import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import siteConfig from '../../data/siteConfig';
import MagneticButton from '../common/MagneticButton';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36);

      if (location.pathname !== '/') return;
      const sectionIds = siteConfig.navLinks.map((l) => l.href.replace('#', ''));
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) current = `#${id}`;
        }
      }
      setActiveSection(current);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  function handleNavClick(e, href) {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -16, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#070709]/80 backdrop-blur-xl py-3.5'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.0 });
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group inline-flex items-center gap-2.5 focus:outline-none"
            aria-label="Back to home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] font-mono text-[11px] font-semibold tracking-wider text-zinc-100 transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
              {siteConfig.shortMark}
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-zinc-100">
                {siteConfig.name}
              </span>
              <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                Full-Stack Dev
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] px-2 py-1.5 backdrop-blur-md md:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeSection === link.href && location.pathname === '/';
              return (
                <a
                  key={link.href}
                  href={location.pathname === '/' ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#070709]' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-accent"
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href={location.pathname === '/' ? '#contact' : '/#contact'}
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden rounded-sm bg-zinc-100 px-4 py-2 text-[13px] font-semibold text-[#070709] transition-colors duration-200 hover:bg-accent md:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] text-zinc-100 transition-colors hover:border-white/30 md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] z-40 border-b border-white/10 bg-[#070709]/95 px-6 pb-8 pt-6 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {siteConfig.navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={location.pathname === '/' ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between border-b border-white/[0.06] py-3.5 font-display text-2xl font-medium text-zinc-100 transition-colors hover:text-accent"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
                </a>
              ))}
              <a
                href={location.pathname === '/' ? '#contact' : '/#contact'}
                onClick={(e) => handleNavClick(e, '#contact')}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 py-3.5 text-sm font-semibold text-[#070709]"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import siteConfig from '../../data/siteConfig';

function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <footer className="border-t border-white/[0.08] bg-[#060608]">
      <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{siteConfig.availability.label}</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
              {siteConfig.name}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
              Independent Full-Stack Developer building custom websites, web applications, SaaS
              products, and operational business software for clients worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-4 md:justify-end">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                to={`/${link.href}`}
                className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              className="inline-flex items-center gap-1 text-sm text-accent transition-opacity hover:opacity-80"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="md:col-span-2 md:flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-accent/50 hover:text-accent"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.name}. Built as an independent freelance developer portfolio.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-600">
            {siteConfig.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

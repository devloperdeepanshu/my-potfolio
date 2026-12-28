import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Boxes,
  Cpu,
  Globe,
  Layers,
  LayoutDashboard,
  ShoppingBag,
  Utensils,
  Workflow,
} from 'lucide-react';
import services from '../../data/services';
import SectionHeader from '../common/SectionHeader';

const ICON_MAP = {
  Globe,
  Layers,
  Boxes,
  Cpu,
  LayoutDashboard,
  Utensils,
  ShoppingBag,
  Workflow,
};

function ServicesSection() {
  function scrollToContact() {
    const el = document.querySelector('#contact');
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -16, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="What I Build"
            title="Custom digital solutions tailored to your business."
            description="From polished brand websites to full multi-tenant SaaS products and internal operations software—designed around your actual requirements."
          />

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm border border-white/15 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-accent/60 hover:text-accent md:self-auto"
          >
            <span>Discuss a Requirement</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.045, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between bg-[#090A0E] p-6 transition-colors duration-300 hover:bg-[#101219] sm:p-7"
              >
                {/* Hover top accent line */}
                <span
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 bg-white/[0.03] text-zinc-200 transition-colors duration-300 group-hover:border-accent/45 group-hover:bg-accent/10 group-hover:text-accent">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[11px] text-zinc-600 transition-colors group-hover:text-accent">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-medium leading-snug text-zinc-100">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-white/[0.05] pt-4">
                  {service.deliverables.map((item, i) => (
                    <React.Fragment key={item}>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500 transition-colors group-hover:text-zinc-300">
                        {item}
                      </span>
                      {i < service.deliverables.length - 1 ? (
                        <span className="text-zinc-700" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;

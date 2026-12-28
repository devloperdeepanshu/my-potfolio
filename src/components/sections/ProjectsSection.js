import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import projects, { PROJECT_CATEGORIES, creativePrototypes } from '../../data/projects';
import SectionHeader from '../common/SectionHeader';
import ProjectPreview from '../previews/ProjectPreview';

function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Heading & Filter Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Selected Work"
            title="Real software built for real operations."
            description="A curated selection of web applications, SaaS platforms, and custom business systems—distinguishing clearly between active builds, full-stack prototypes, and frontend experiments."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative overflow-hidden rounded-sm border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                    isActive
                      ? 'border-accent text-[#070709]'
                      : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="projectFilterActive"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 bg-accent"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Project Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              // Asymmetrical spans when viewing "All"
              let colSpan = 'lg:col-span-6';
              if (activeCategory === 'All') {
                if (project.index === '01') colSpan = 'lg:col-span-7';
                else if (project.index === '02') colSpan = 'lg:col-span-5';
                else if (project.index === '05') colSpan = 'lg:col-span-8';
                else if (project.index === '06') colSpan = 'lg:col-span-4';
                else if (project.index === '07') colSpan = 'lg:col-span-6';
                else if (project.index === '08') colSpan = 'lg:col-span-6';
              }

              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.06, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group surface-card relative flex flex-col overflow-hidden rounded-sm ${colSpan}`}
                >
                  {/* Visual Preview Container */}
                  <Link
                    to={`/projects/${project.slug}`}
                    data-cursor="VIEW CASE"
                    className="relative block h-[285px] w-full overflow-hidden border-b border-white/[0.06] sm:h-[325px]"
                    aria-label={`Open ${project.title} case study`}
                  >
                    <ProjectPreview project={project} />
                  </Link>

                  {/* Card Metadata & Description */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                            <span className="text-accent">{project.index}</span>
                            <span className="text-zinc-700">/</span>
                            <span>{project.category}</span>
                            <span
                              className={`ml-1 rounded-sm border px-2 py-0.5 text-[9px] font-medium tracking-[0.12em] ${
                                project.statusTone === 'accent'
                                  ? 'border-accent/40 bg-accent/10 text-accent'
                                  : 'border-white/[0.12] bg-white/[0.03] text-zinc-300'
                              }`}
                            >
                              {project.status}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-zinc-50 transition-colors group-hover:text-accent sm:text-[26px]">
                            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                          </h3>
                          <p className="mt-1 text-sm font-medium text-zinc-300">
                            {project.subtitle}
                          </p>
                        </div>

                        <Link
                          to={`/projects/${project.slug}`}
                          aria-label={`View ${project.title}`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.02] text-zinc-300 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#070709]"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                        {project.summary}
                      </p>
                    </div>

                    {/* Tech Stack & Actions Footer */}
                    <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 ? (
                          <span className="rounded-sm border border-white/[0.05] px-2 py-1 font-mono text-[10px] text-zinc-500">
                            +{project.technologies.length - 5}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:text-accent"
                          >
                            <span>Live</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : null}
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-opacity hover:opacity-80"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Additional Creative Prototypes & Frontend Craft Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-sm border border-white/[0.08] bg-[#0B0C11] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.06] pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-accent" />
              <h3 className="font-display text-lg font-medium text-zinc-100">
                Additional Web Builds &amp; Interactive Prototypes
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              UI Craft · Motion · Utilities
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {creativePrototypes.map((item) => (
              <div key={item.title} className="flex flex-col justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {item.tag}
                  </span>
                  <h4 className="mt-1.5 font-display text-base font-medium text-zinc-100">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] text-zinc-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProjectsSection;

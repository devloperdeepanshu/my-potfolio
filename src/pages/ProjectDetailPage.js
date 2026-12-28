import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
} from 'lucide-react';
import projects from '../data/projects';
import ProjectPreview from '../components/previews/ProjectPreview';
import MagneticButton from '../components/common/MagneticButton';
import NotFoundPage from './NotFoundPage';

function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <NotFoundPage />;
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="min-h-screen pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Projects</span>
          </Link>
        </motion.div>

        {/* Hero Title & Status */}
        <div className="mt-8 border-b border-white/[0.08] pb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs text-accent">{project.index}</span>
            <span className="text-zinc-700">/</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              {project.category}
            </span>
            <span
              className={`rounded-sm border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                project.statusTone === 'accent'
                  ? 'border-accent/45 bg-accent/10 text-accent'
                  : 'border-white/15 bg-white/[0.03] text-zinc-200'
              }`}
            >
              {project.status}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-zinc-50 sm:text-5xl lg:text-6xl"
          >
            {project.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-3 max-w-2xl text-lg text-zinc-300 sm:text-xl"
          >
            {project.subtitle}
          </motion.p>

          {/* Meta Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Role
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-100">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Project Type
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-100">{project.timeframe}</p>
            </div>
            {project.highlights[0] ? (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  {project.highlights[0].label}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">
                  {project.highlights[0].value}
                </p>
              </div>
            ) : null}
            <div className="flex items-end lg:justify-end">
              {project.liveUrl ? (
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-sm bg-accent px-5 py-2.5 text-xs font-semibold text-[#070709] hover:bg-[#d5ff56]"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </MagneticButton>
              ) : (
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-accent/40 bg-accent/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-colors hover:bg-accent hover:text-[#070709]"
                >
                  <span>Request Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </motion.div>
        </div>

        {/* Large Interactive Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-hidden rounded-sm border border-white/10 shadow-soft"
        >
          <ProjectPreview project={project} detailed />
        </motion.div>

        {/* Architecture Highlights Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-sm border border-white/[0.07] bg-[#0C0D12] p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                {h.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-medium text-zinc-100">{h.value}</p>
            </div>
          ))}
        </div>

        {/* Narrative Breakdown */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-10 md:col-span-8">
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Overview
              </h2>
              <p className="mt-4 text-base leading-[1.85] text-zinc-300">{project.overview}</p>
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="rounded-sm border border-white/[0.08] bg-[#0B0C11] p-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  The Challenge
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.problem}</p>
              </section>

              <section className="rounded-sm border border-white/[0.08] bg-[#0B0C11] p-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  The Solution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.solution}</p>
              </section>
            </div>

            {/* Implemented Features */}
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Implemented Features &amp; Modules
              </h2>
              <ul className="mt-5 space-y-3">
                {project.implementedFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 rounded-sm border border-white/[0.06] bg-white/[0.015] p-4 text-sm leading-relaxed text-zinc-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Planned Features — Transparent Distinction */}
            {project.plannedFeatures && project.plannedFeatures.length > 0 ? (
              <section className="rounded-sm border border-white/[0.08] bg-[#0C0D12] p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                  <Clock className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Planned / Pending Configuration</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {project.plannedFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.architectureNote ? (
              <div className="flex items-start gap-3 rounded-sm border border-accent/25 bg-accent/[0.05] p-5 text-sm leading-relaxed text-zinc-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p>{project.architectureNote}</p>
              </div>
            ) : null}
          </div>

          {/* Right Sidebar: Stack & Inquiry */}
          <aside className="space-y-6 md:col-span-4">
            <div className="rounded-sm border border-white/[0.08] bg-[#0B0C11] p-6 md:sticky md:top-28">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                Technologies Used
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-white/10 bg-[#070709] px-3 py-1.5 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/[0.07] pt-6">
                <h3 className="font-display text-lg font-medium text-zinc-100">
                  Need something similar?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  I build custom systems adapted to your business workflow, branding, and team
                  roles.
                </p>
                <Link
                  to="/#contact"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#d5ff56]"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-20 border-t border-white/[0.08] pt-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            Next Case Study
          </p>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group mt-4 flex flex-col justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#0B0C11] p-7 transition-colors hover:border-accent/50 sm:flex-row sm:items-center"
          >
            <div>
              <span className="font-mono text-xs text-accent">{nextProject.index}</span>
              <h3 className="mt-1 font-display text-2xl font-medium text-zinc-100 transition-colors group-hover:text-accent sm:text-3xl">
                {nextProject.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{nextProject.subtitle}</p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-white/[0.02] text-zinc-200 transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-[#070709]">
              <ArrowRight className="h-5 w-5" />
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetailPage;

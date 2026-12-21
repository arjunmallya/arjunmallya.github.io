import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { ProjectCategory } from '@/types/portfolio';
import { TiltCard } from '@/components/ui/TiltCard';
import { ProjectMockup } from '@/components/projects/ProjectMockup';

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = [
  'All',
  'AI Automation',
  'Full Stack Development',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Filter Switcher */}
        <div className="gsap-reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300">
              02 / Selected Systems &amp; Products
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.08] text-bone-50 sm:text-5xl">
              Engineered for Real Operations.
            </h2>
            <p className="mt-4 text-base text-bone-400">
              A curated showcase spanning AI automation platforms and full-stack
              web applications—architected from problem discovery to production
              deployment.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 self-start rounded-full border border-white/10 bg-obsidian-900/80 p-1.5"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? 'text-obsidian-950'
                      : 'text-bone-400 hover:text-bone-100'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-0 rounded-full bg-bone-50"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Overview Strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-titanium-400/20 bg-titanium-400/[0.04] px-5 py-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-titanium-300">
              Category A · AI Automation
            </p>
            <p className="mt-1 text-xs leading-relaxed text-bone-400">
              WhatsApp Business API workflows, AI chatbots, calling &amp; email
              agents, automated lead qualification, and CRM orchestration.
            </p>
          </div>
          <div className="rounded-2xl border border-champagne-400/20 bg-champagne-400/[0.04] px-5 py-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-champagne-300">
              Category B · Full Stack Development
            </p>
            <p className="mt-1 text-xs leading-relaxed text-bone-400">
              Multi-tenant SaaS platforms, clinic operations software, custom
              CRMs, authentication systems, and REST API architectures.
            </p>
          </div>
        </div>

        {/* Editorial Project Showcase */}
        <div className="mt-12 space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isTitanium = project.accentColor === 'titanium';
              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard className="surface-panel group overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
                    <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
                      {/* Left: Editorial Breakdown */}
                      <div className="flex min-w-0 flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-xs text-bone-500">
                              0{index + 1}
                            </span>
                            <span
                              className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                                isTitanium
                                  ? 'border-titanium-400/30 bg-titanium-400/10 text-titanium-300'
                                  : 'border-champagne-400/30 bg-champagne-400/10 text-champagne-300'
                              }`}
                            >
                              {project.category}
                            </span>
                          </div>

                          <h3 className="font-editorial mt-4 text-2xl font-bold text-bone-50 sm:text-4xl">
                            {project.name}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-bone-200">
                            {project.tagline}
                          </p>
                          <p className="mt-4 text-sm leading-relaxed text-bone-400">
                            {project.shortOverview}
                          </p>

                          <div className="mt-5 space-y-2.5 border-l border-white/10 pl-4 text-xs">
                            <div>
                              <span className="font-mono uppercase tracking-wider text-bone-500">
                                Problem Solved:{' '}
                              </span>
                              <span className="text-bone-200/90">
                                {project.problemSolved}
                              </span>
                            </div>
                            <div>
                              <span className="font-mono uppercase tracking-wider text-bone-500">
                                Contribution:{' '}
                              </span>
                              <span className="text-bone-200/90">
                                {project.contribution}
                              </span>
                            </div>
                          </div>

                          {/* Tech Stack */}
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-bone-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-bone-50 px-5 py-2.5 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-titanium-300"
                          >
                            <span>View Architecture &amp; Case Study</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-bone-200 hover:text-titanium-300"
                            >
                              <span>Live Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-bone-400 hover:text-bone-100"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>Source</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Right: Interactive Browser Mockup */}
                      <Link
                        to={`/projects/${project.slug}`}
                        aria-label={`Open ${project.name} case study`}
                        className="block min-w-0 transition-transform duration-500 ease-out group-hover:-translate-y-1"
                      >
                        <ProjectMockup variant={project.mockupTabs[0].variant} />
                      </Link>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

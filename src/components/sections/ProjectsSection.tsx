import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { ProjectCategory } from '@/types/portfolio';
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
      className="border-b border-[#E2E8F0] bg-white py-16 transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
              02 / Selected Systems &amp; Products
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.12] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Engineered for Real Operations.
            </h2>
            <p className="mt-4 text-base text-[#475569] dark:text-[#94A3B8]">
              A curated showcase spanning AI automation platforms and full-stack
              web applications—architected from problem discovery to production
              deployment.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 self-start rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 dark:border-[#1E293B] dark:bg-[#0F172A]"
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
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Overview Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/60 px-5 py-4 dark:border-[#1E3A8A] dark:bg-[#172554]/40">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-[#93C5FD]">
              Category A · AI Automation
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              WhatsApp Business API workflows, AI chatbots, calling &amp; email
              agents, automated lead qualification, and CRM orchestration.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 dark:border-[#1E293B] dark:bg-[#162033]">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              Category B · Full Stack Development
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Multi-tenant SaaS platforms, clinic operations software, custom
              CRMs, authentication systems, and REST API architectures.
            </p>
          </div>
        </div>

        {/* Project Cards */}
        <div className="mt-10 space-y-8">
          {filteredProjects.map((project, index) => {
            const isBlue = project.accentColor === 'titanium';
            return (
              <article
                key={project.slug}
                className="surface-card group overflow-hidden rounded-2xl p-5 transition-colors hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 sm:p-8 lg:p-10"
              >
                <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10">
                  {/* Left: Editorial Breakdown */}
                  <div className="flex min-w-0 flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                          0{index + 1}
                        </span>
                        <span
                          className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${
                            isBlue
                              ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]'
                              : 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1] dark:border-[#075985] dark:bg-[#082F49]/70 dark:text-[#7DD3FC]'
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3 className="font-editorial mt-4 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-3xl">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                        {project.tagline}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {project.shortOverview}
                      </p>

                      <div className="mt-5 space-y-2.5 border-l-2 border-[#BFDBFE] pl-4 text-xs dark:border-[#1E3A8A]">
                        <div>
                          <span className="font-mono font-semibold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                            Problem Solved:{' '}
                          </span>
                          <span className="text-[#475569] dark:text-[#94A3B8]">
                            {project.problemSolved}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
                            Contribution:{' '}
                          </span>
                          <span className="text-[#475569] dark:text-[#94A3B8]">
                            {project.contribution}
                          </span>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] text-[#334155] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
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
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                      >
                        <span>View Architecture &amp; Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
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
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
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
                    className="block min-w-0 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <ProjectMockup variant={project.mockupTabs[0].variant} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

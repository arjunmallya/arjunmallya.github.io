import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { ProjectCardItem, ProjectCategory } from '@/types/portfolio';

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = [
  'All',
  'AI Automation',
  'Full Stack Development',
];

function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectCardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(resolveAssetUrl('projects.json'), {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Failed to load projects (${response.status})`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Invalid projects.json format: expected an array');
        }
        setProjects(data as ProjectCardItem[]);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError((err as Error).message || 'Unable to load projects.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProjects();
    return () => controller.abort();
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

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

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="surface-card overflow-hidden rounded-2xl animate-pulse"
              >
                <div className="h-40 w-full bg-[#EFF6FF] dark:bg-[#1E293B]" />
                <div className="space-y-2.5 p-4">
                  <div className="h-5 w-2/3 rounded bg-[#E2E8F0] dark:bg-[#1E293B]" />
                  <div className="h-8 w-full rounded bg-[#F1F5F9] dark:bg-[#0F172A]" />
                  <div className="h-8 w-28 rounded-lg bg-[#DBEAFE] dark:bg-[#1E3A8A]/40" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-10 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] p-6 text-sm text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]">
            {error}
          </div>
        )}

        {/* 3-Column Compact Clickable Project Cards Grid */}
        {!loading && !error && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const isAi = project.category === 'AI Automation';
              const hasImageError = Boolean(failedImages[project.id]);
              const buttonText = project.buttonLabel || 'View Project';
              const external = isExternalUrl(project.projectUrl);

              const cardClassName =
                'surface-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/70 hover:shadow-[0_18px_36px_-14px_rgba(37,99,235,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:hover:border-[#3B82F6]/70';

              const cardInner = (
                <>
                  {/* Compact Project Image */}
                  <div className="relative h-40 w-full overflow-hidden border-b border-[#E2E8F0] bg-[#EFF6FF] dark:border-[#1E293B] dark:bg-[#0F172A]">
                    {!hasImageError && project.image ? (
                      <img
                        src={resolveAssetUrl(project.image)}
                        alt={project.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-[#2563EB] dark:text-[#60A5FA]">
                        <FolderGit2 className="h-7 w-7 opacity-80" />
                        <span className="font-mono text-xs font-medium">
                          {project.name}
                        </span>
                      </div>
                    )}

                    <span
                      className={`absolute left-3 top-3 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
                        isAi
                          ? 'border-[#BFDBFE]/90 bg-white/90 text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#0F172A]/85 dark:text-[#93C5FD]'
                          : 'border-[#BAE6FD]/90 bg-white/90 text-[#0369A1] dark:border-[#075985] dark:bg-[#0F172A]/85 dark:text-[#7DD3FC]'
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Compact Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-editorial line-clamp-1 text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                        {project.name}
                      </h3>

                      {project.description && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                          {project.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
                      {project.techStack && project.techStack.length > 0 ? (
                        <span className="truncate font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                          {project.techStack.slice(0, 2).join(' · ')}
                        </span>
                      ) : (
                        <span />
                      )}

                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors group-hover:bg-[#1D4ED8]">
                        <span>{buttonText}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </>
              );

              return external ? (
                <a
                  key={project.id}
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name}`}
                  className={cardClassName}
                >
                  {cardInner}
                </a>
              ) : (
                <Link
                  key={project.id}
                  to={project.projectUrl}
                  aria-label={`Open ${project.name}`}
                  className={cardClassName}
                >
                  {cardInner}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

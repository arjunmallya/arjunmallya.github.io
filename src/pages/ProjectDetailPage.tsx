import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  Github,
  Globe,
  Monitor,
} from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '@/data/projects';
import { SITE_CONFIG } from '@/data/profile';
import { ArchitectureNode } from '@/types/portfolio';
import { SeoHead } from '@/components/seo/SeoHead';
import { ProjectMockup } from '@/components/projects/ProjectMockup';

function layerBadge(layer: ArchitectureNode['layer']) {
  switch (layer) {
    case 'client':
      return {
        label: 'Client Interface',
        Icon: Monitor,
        color:
          'text-[#1D4ED8] border-[#BFDBFE] bg-[#EFF6FF] dark:text-[#93C5FD] dark:border-[#1E3A8A] dark:bg-[#172554]/70',
      };
    case 'orchestration':
      return {
        label: 'Orchestration & API',
        Icon: Cpu,
        color:
          'text-[#0369A1] border-[#BAE6FD] bg-[#F0F9FF] dark:text-[#7DD3FC] dark:border-[#075985] dark:bg-[#082F49]/70',
      };
    case 'data':
      return {
        label: 'Data Persistence',
        Icon: Database,
        color:
          'text-[#0F172A] border-[#CBD5E1] bg-[#F8FAFC] dark:text-[#F8FAFC] dark:border-[#334155] dark:bg-[#1E293B]',
      };
    case 'external':
      return {
        label: 'External Channel',
        Icon: Globe,
        color:
          'text-[#475569] border-[#E2E8F0] bg-[#F8FAFC] dark:text-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#0F172A]',
      };
  }
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [activeTabId, setActiveTabId] = useState<string>('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project?.mockupTabs.length) {
      setActiveTabId(project.mockupTabs[0].id);
    }
  }, [slug, project]);

  const structuredData = useMemo(() => {
    if (!project) return [];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: project.name,
        applicationCategory: project.category,
        description: project.shortOverview,
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.siteUrl,
        },
        url: `${SITE_CONFIG.siteUrl}/projects/${project.slug}`,
      },
    ];
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F4F7FB] px-4 py-20 text-center transition-colors duration-200 dark:bg-[#0B1120]">
        <SeoHead
          title={`Project Not Found — ${SITE_CONFIG.name}`}
          description="The requested project case study could not be found."
          canonicalPath="/projects"
        />
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
          404 / Case Study Not Found
        </p>
        <h1 className="font-editorial mt-3 text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-5xl">
          Project Not Available
        </h1>
        <Link
          to="/#projects"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const currentTab =
    project.mockupTabs.find((t) => t.id === activeTabId) ??
    project.mockupTabs[0];

  return (
    <main className="min-h-screen bg-[#F4F7FB] pb-20 pt-10 transition-colors duration-200 dark:bg-[#0B1120] sm:pt-14">
      <SeoHead
        title={`${project.name} — ${project.tagline} | ${SITE_CONFIG.name}`}
        description={project.shortOverview}
        canonicalPath={`/projects/${project.slug}`}
        type="article"
        structuredData={structuredData}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/#projects"
          className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-[#E2E8F0] pb-10 dark:border-[#1E293B]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]">
              {project.category}
            </span>
            <span className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {project.tagline}
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-extrabold leading-[1.1] text-[#0F172A] dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-lg">
            {project.shortOverview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1D4ED8]"
              >
                <span>Open Live Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-medium text-[#0F172A] hover:border-[#2563EB] dark:border-[#1E293B] dark:bg-[#162033] dark:text-[#F8FAFC] dark:hover:border-[#3B82F6]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View Repository</span>
              </a>
            )}
            <Link
              to="/#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#1E293B] dark:bg-[#162033] dark:text-[#F8FAFC] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
            </Link>
          </div>
        </header>

        {/* Visual Demonstration Tabs */}
        <section aria-label="Visual Demonstration" className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                Interactive System Preview
              </p>
              <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">{currentTab.caption}</p>
            </div>
            <div className="inline-flex shrink-0 flex-wrap gap-1 self-start rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-sm dark:border-[#1E293B] dark:bg-[#162033]">
              {project.mockupTabs.map((tab) => {
                const active = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                      active
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ProjectMockup variant={currentTab.variant} />
        </section>

        {/* Problem Solved & Contribution */}
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="surface-card rounded-2xl p-6 sm:p-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              Problem Solved
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Operational Bottleneck
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {project.problemSolved}
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 sm:p-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              My Contribution
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Engineering Ownership
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {project.contribution}
            </p>
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="surface-card mt-12 rounded-2xl p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              Technical Architecture
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-3xl">
              System Layers &amp; Data Flow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {project.architectureSummary}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.architectureNodes.map((node) => {
              const badge = layerBadge(node.layer);
              const Icon = badge.Icon;
              return (
                <div
                  key={node.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#0F172A]"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${badge.color}`}
                  >
                    <Icon className="h-3 w-3" />
                    {badge.label}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {node.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {node.role}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 border-t border-[#E2E8F0] pt-6 dark:border-[#1E293B]">
            <p className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              Core Technology Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs text-[#334155] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            Capabilities
          </p>
          <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] sm:text-3xl">
            Key System Features
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {project.keyFeatures.map((feature, idx) => (
              <div
                key={feature.title}
                className="surface-card rounded-xl p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial mt-2 text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <section className="mt-14 border-t border-[#E2E8F0] pt-10 dark:border-[#1E293B]">
          <Link
            to={`/projects/${nextProject.slug}`}
            className="surface-card group flex flex-col justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-[#2563EB] dark:hover:border-[#3B82F6] sm:flex-row sm:items-center sm:p-7"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                Next Case Study
              </p>
              <h3 className="font-editorial mt-1 text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA] sm:text-2xl">
                {nextProject.name} — {nextProject.tagline}
              </h3>
            </div>
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors group-hover:border-[#2563EB] group-hover:bg-[#EFF6FF] group-hover:text-[#2563EB] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:group-hover:border-[#3B82F6] dark:group-hover:bg-[#172554]/70 dark:group-hover:text-[#60A5FA]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}

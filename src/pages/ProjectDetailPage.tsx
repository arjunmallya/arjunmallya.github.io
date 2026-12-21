import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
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
      return { label: 'Client Interface', Icon: Monitor, color: 'text-titanium-300 border-titanium-400/30 bg-titanium-400/10' };
    case 'orchestration':
      return { label: 'Orchestration & API', Icon: Cpu, color: 'text-champagne-300 border-champagne-400/30 bg-champagne-400/10' };
    case 'data':
      return { label: 'Data Persistence', Icon: Database, color: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10' };
    case 'external':
      return { label: 'External Channel', Icon: Globe, color: 'text-bone-200 border-white/15 bg-white/[0.04]' };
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
      <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-24 text-center">
        <SeoHead
          title={`Project Not Found — ${SITE_CONFIG.name}`}
          description="The requested project case study could not be found."
          canonicalPath="/projects"
        />
        <p className="font-mono text-xs uppercase tracking-widest text-titanium-300">
          404 / Case Study Not Found
        </p>
        <h1 className="font-editorial mt-3 text-3xl font-bold text-bone-50 sm:text-5xl">
          Project Not Available
        </h1>
        <Link
          to="/#projects"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-bone-50 px-6 py-3 text-xs font-semibold text-obsidian-950"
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
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-obsidian-950 pb-24 pt-28 sm:pt-32"
    >
      <SeoHead
        title={`${project.name} — ${project.tagline} | ${SITE_CONFIG.name}`}
        description={project.shortOverview}
        canonicalPath={`/projects/${project.slug}`}
        type="article"
        structuredData={structuredData}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-bone-400 transition-colors hover:text-titanium-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Projects</span>
        </Link>

        {/* Immersive Header */}
        <header className="mt-8 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-titanium-400/30 bg-titanium-400/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-titanium-300">
              {project.category}
            </span>
            <span className="font-mono text-xs text-bone-500">
              {project.tagline}
            </span>
          </div>

          <h1 className="font-editorial mt-5 text-4xl font-extrabold leading-[1.04] text-bone-50 sm:text-6xl">
            {project.name}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-bone-200/85 sm:text-lg">
            {project.shortOverview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-bone-50 px-6 py-3 text-xs font-semibold text-obsidian-950 hover:bg-titanium-300"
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
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-900 px-5 py-3 text-xs font-medium text-bone-100 hover:border-titanium-400/40"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View Repository</span>
              </a>
            )}
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-medium text-bone-100 transition-colors hover:border-titanium-400/40"
            >
              <span>Build Something Similar</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-titanium-300" />
            </Link>
          </div>
        </header>

        {/* Visual Demonstration Tabs */}
        <section aria-label="Visual Demonstration" className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-titanium-300">
                Interactive System Preview
              </p>
              <p className="mt-1 text-sm text-bone-400">{currentTab.caption}</p>
            </div>
            <div className="flex flex-wrap gap-2 rounded-full border border-white/10 bg-obsidian-900 p-1">
              {project.mockupTabs.map((tab) => {
                const active = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-bone-50 text-obsidian-950'
                        : 'text-bone-400 hover:text-bone-100'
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
        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="surface-panel rounded-3xl p-7">
            <p className="font-mono text-[11px] uppercase tracking-wider text-champagne-300">
              Problem Solved
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-bone-50">
              Operational Bottleneck
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-bone-200/85">
              {project.problemSolved}
            </p>
          </div>

          <div className="surface-panel rounded-3xl p-7">
            <p className="font-mono text-[11px] uppercase tracking-wider text-titanium-300">
              My Contribution
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-bone-50">
              Engineering Ownership
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-bone-200/85">
              {project.contribution}
            </p>
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="mt-14 surface-panel rounded-3xl p-7 sm:p-9">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-titanium-300">
              Technical Architecture
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-bone-50 sm:text-3xl">
              System Layers &amp; Data Flow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-bone-400">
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
                  className="rounded-2xl border border-white/10 bg-black/45 p-5"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${badge.color}`}
                  >
                    <Icon className="h-3 w-3" />
                    {badge.label}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-bone-50">
                    {node.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-bone-400">
                    {node.role}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-bone-500">
              Core Technology Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-bone-100"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-14">
          <p className="font-mono text-[11px] uppercase tracking-wider text-titanium-300">
            Capabilities
          </p>
          <h2 className="font-editorial mt-2 text-2xl font-bold text-bone-50 sm:text-3xl">
            Key System Features
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {project.keyFeatures.map((feature, idx) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/[0.08] bg-obsidian-900/65 p-6"
              >
                <span className="font-mono text-xs text-titanium-300">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial mt-2 text-lg font-bold text-bone-50">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <section className="mt-16 border-t border-white/10 pt-10">
          <Link
            to={`/projects/${nextProject.slug}`}
            className="surface-panel group flex flex-col justify-between gap-4 rounded-3xl p-7 transition-colors hover:border-titanium-400/40 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-bone-500">
                Next Case Study
              </p>
              <h3 className="font-editorial mt-1 text-2xl font-bold text-bone-50 group-hover:text-titanium-300">
                {nextProject.name} — {nextProject.tagline}
              </h3>
            </div>
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-bone-50 transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </section>
      </div>
    </motion.main>
  );
}

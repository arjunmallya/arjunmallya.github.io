import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Cpu, Layers3, Sparkles, Workflow } from 'lucide-react';
import { SITE_CONFIG } from '@/data/profile';
import { SceneBoundary } from '@/components/three/SceneBoundary';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const AboutCoreScene = lazy(
  () => import('@/components/three/AboutCoreScene'),
);

const PRINCIPLES = [
  {
    icon: Workflow,
    title: 'Intelligent Automation First',
    detail:
      'Replacing manual bottlenecks with reliable AI agents, webhook pipelines, and automated operational workflows.',
  },
  {
    icon: Layers3,
    title: 'Full Stack Product Architecture',
    detail:
      'Designing cohesive systems from pixel-accurate React/Next.js interfaces down to NestJS, Prisma, and PostgreSQL.',
  },
  {
    icon: Cpu,
    title: 'Practical, Scalable Engineering',
    detail:
      'Clean TypeScript contracts, resilient API integrations, and maintainable software built for long-term iteration.',
  },
  {
    icon: Sparkles,
    title: 'Business & Growth Alignment',
    detail:
      'Combining engineering execution with digital marketing awareness so products don’t just run—they convert and scale.',
  },
];

export function AboutSection() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          {/* Left: Subtle 3D Architectural Module */}
          <div className="gsap-reveal relative">
            <div className="surface-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-titanium-300">
                    System Core · Arjun Mallya V
                  </p>
                  <p className="mt-1 text-xs text-bone-400">
                    {SITE_CONFIG.location}
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-champagne-300">
                  Product + AI
                </span>
              </div>

              {/* 3D Canvas Stage */}
              <div className="relative my-4 h-72 w-full sm:h-80">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_65%)]"
                />
                {inView && (
                  <SceneBoundary>
                    <Suspense
                      fallback={
                        <div className="flex h-full items-center justify-center font-mono text-xs text-bone-500">
                          Initializing 3D core...
                        </div>
                      }
                    >
                      <AboutCoreScene reducedMotion={reducedMotion} />
                    </Suspense>
                  </SceneBoundary>
                )}
              </div>

              {/* Focus Pillars Strip */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                {[
                  { label: 'Full Stack', sub: 'Web & SaaS' },
                  { label: 'AI Systems', sub: 'Agents & Flows' },
                  { label: 'Growth Tech', sub: 'Marketing & CRM' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5"
                  >
                    <p className="text-xs font-semibold text-bone-50">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-bone-400">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="gsap-reveal">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300">
              01 / Philosophy &amp; Approach
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.1] text-bone-50 sm:text-5xl">
              Beyond Code. Building Intelligent Solutions.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-bone-200/85">
              <p>
                I approach software with a product-first mindset—viewing every
                interface, backend service, and automation pipeline as part of a
                unified business engine rather than isolated code.
              </p>
              <p>
                With hands-on experience building full-stack web applications,
                SaaS platforms, and AI-powered business automation, I focus on
                turning complex operational challenges into clean, dependable
                digital products that teams actually enjoy using.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/[0.07] bg-obsidian-900/60 p-4 transition-colors hover:border-titanium-400/30"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-titanium-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-bone-50">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-bone-400">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

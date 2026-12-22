import { Cpu, Layers3, Sparkles, Workflow } from 'lucide-react';
import { SITE_CONFIG } from '@/data/profile';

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
      'Designing cohesive systems from responsive React and Next.js interfaces down to NestJS, Prisma, and PostgreSQL.',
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
      'Combining engineering execution with digital marketing awareness so products run reliably and support business growth.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E2E8F0] bg-[#F4F7FB] py-16 transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Structured Engineering Profile Card */}
          <div className="lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
                    Engineering Profile
                  </p>
                  <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                    {SITE_CONFIG.location}
                  </p>
                </div>
                <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-medium text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]">
                  Product + AI
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  Primary Expertise
                </p>
                <ul className="space-y-2.5">
                  {SITE_CONFIG.expertisePillars.map((pillar, idx) => (
                    <li
                      key={pillar}
                      className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        0{idx + 1}
                      </span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-[#E2E8F0] pt-5 text-center dark:border-[#1E293B]">
                {[
                  { label: 'Full Stack', sub: 'Web & SaaS' },
                  { label: 'AI Systems', sub: 'Agents & Flows' },
                  { label: 'Growth Tech', sub: 'Marketing & CRM' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-2.5 dark:border-[#1E293B] dark:bg-[#0F172A]"
                  >
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
              01 / Philosophy &amp; Approach
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.15] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Beyond Code. Building Intelligent Solutions.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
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
                    className="surface-card rounded-xl p-5 transition-colors hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#60A5FA]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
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

import { ArrowDown } from 'lucide-react';
import { SITE_CONFIG } from '@/data/profile';

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-white via-white to-[#F4F7FB] py-12 transition-colors duration-200 dark:border-[#1E293B] dark:from-[#0B1120] dark:via-[#0B1120] dark:to-[#0F172A] sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#DBEAFE]/50 blur-3xl dark:bg-[#1D4ED8]/20"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Introduction */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Availability Status */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-medium text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]">
              <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
              <span>{SITE_CONFIG.availabilityText}</span>
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
              {SITE_CONFIG.eyebrow}
            </p>

            <h1 className="font-editorial mt-4 text-3xl font-extrabold leading-[1.1] text-[#0F172A] dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]">
              Engineering Digital Experiences.{' '}
              <span className="text-[#2563EB] dark:text-[#3B82F6]">Automating What&apos;s Next.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] dark:text-[#94A3B8] sm:text-lg">
              {SITE_CONFIG.subheadline}
            </p>

            {/* Primary CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
              >
                <span>Explore My Work</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right (Desktop) / Top (Mobile): Dedicated Profile Photo Frame */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[380px]">
              <div className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2.5 shadow-[0_20px_50px_-15px_rgba(37,99,235,0.2)] dark:border-[#1E3A8A] dark:bg-[#162033] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#0F172A]">
                  <img
                    src="/images/arjun-profile.jpg"
                    alt="Arjun Mallya V — Full Stack Developer and AI Automation Specialist"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1.5 pb-1">
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {SITE_CONFIG.name}
                    </p>
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                      Full Stack &amp; AI Automation
                    </p>
                  </div>
                  <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]">
                    {SITE_CONFIG.location.split('·')[0].trim()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

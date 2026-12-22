import { SERVICES } from '@/data/services';
import { ServiceItem } from '@/types/portfolio';

function ServiceVisual({ type }: { type: ServiceItem['visualType'] }) {
  switch (type) {
    case 'automation':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="6" y="18" width="22" height="20" rx="5" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <path d="M28 28H48M48 28L64 14M48 28L64 42" className="stroke-[#94A3B8] dark:stroke-[#475569]" strokeWidth="1.5" />
          <rect x="64" y="6" width="22" height="16" rx="4" className="fill-[#F0F9FF] stroke-[#0284C7] dark:fill-[#082F49] dark:stroke-[#38BDF8]" strokeWidth="1.5" />
          <rect x="64" y="34" width="22" height="16" rx="4" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <circle cx="104" cy="28" r="8" className="fill-white stroke-[#0F172A] dark:fill-[#0F172A] dark:stroke-[#CBD5E1]" strokeWidth="1.5" />
          <path d="M86 14L96 24M86 42L96 32" className="stroke-[#94A3B8] dark:stroke-[#475569]" strokeWidth="1.5" />
        </svg>
      );
    case 'webapp':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="104" height="40" rx="6" className="fill-[#F8FAFC] stroke-[#CBD5E1] dark:fill-[#0F172A] dark:stroke-[#334155]" strokeWidth="1.5" />
          <path d="M8 18H112" className="stroke-[#CBD5E1] dark:stroke-[#334155]" strokeWidth="1.5" />
          <rect x="16" y="24" width="28" height="18" rx="3" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <rect x="50" y="24" width="52" height="7" rx="2" className="fill-[#CBD5E1]/60 dark:fill-[#334155]" />
          <rect x="50" y="35" width="36" height="7" rx="2" className="fill-[#2563EB]/25 dark:fill-[#3B82F6]/35" />
        </svg>
      );
    case 'saas':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="14" y="24" width="92" height="24" rx="5" className="fill-[#F8FAFC] stroke-[#CBD5E1] dark:fill-[#0F172A] dark:stroke-[#334155]" strokeWidth="1.5" />
          <rect x="24" y="15" width="72" height="24" rx="5" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <rect x="34" y="6" width="52" height="24" rx="5" className="fill-white stroke-[#0284C7] dark:fill-[#162033] dark:stroke-[#38BDF8]" strokeWidth="1.5" />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <circle cx="20" cy="28" r="10" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <circle cx="60" cy="14" r="7" className="fill-[#F0F9FF] stroke-[#0284C7] dark:fill-[#082F49] dark:stroke-[#38BDF8]" strokeWidth="1.5" />
          <circle cx="60" cy="42" r="7" className="fill-[#F8FAFC] stroke-[#94A3B8] dark:fill-[#0F172A] dark:stroke-[#475569]" strokeWidth="1.5" />
          <circle cx="100" cy="28" r="10" className="fill-white stroke-[#0F172A] dark:fill-[#0F172A] dark:stroke-[#CBD5E1]" strokeWidth="1.5" />
          <path d="M29 24L53 16M29 32L53 40M67 16L91 24M67 40L91 32" className="stroke-[#2563EB]/55 dark:stroke-[#60A5FA]/60" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'crm':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="28" height="36" rx="4" className="fill-[#F8FAFC] stroke-[#CBD5E1] dark:fill-[#0F172A] dark:stroke-[#334155]" strokeWidth="1.5" />
          <rect x="46" y="10" width="28" height="36" rx="4" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <rect x="82" y="10" width="28" height="36" rx="4" className="fill-[#F0F9FF] stroke-[#0284C7] dark:fill-[#082F49] dark:stroke-[#38BDF8]" strokeWidth="1.5" />
          <path d="M16 20H32M52 20H68M52 28H64M88 20H104" className="stroke-[#1E293B]/65 dark:stroke-[#CBD5E1]/70" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'chatbot':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="12" y="10" width="54" height="22" rx="8" className="fill-[#EFF6FF] stroke-[#2563EB] dark:fill-[#172554] dark:stroke-[#60A5FA]" strokeWidth="1.5" />
          <rect x="54" y="26" width="54" height="22" rx="8" className="fill-white stroke-[#0284C7] dark:fill-[#0F172A] dark:stroke-[#38BDF8]" strokeWidth="1.5" />
          <circle cx="28" cy="21" r="2" className="fill-[#2563EB] dark:fill-[#60A5FA]" />
          <circle cx="38" cy="21" r="2" className="fill-[#2563EB] dark:fill-[#60A5FA]" />
          <circle cx="48" cy="21" r="2" className="fill-[#2563EB] dark:fill-[#60A5FA]" />
        </svg>
      );
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[#E2E8F0] bg-white py-16 transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
            04 / Core Capabilities
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.12] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            Areas of Engineering Focus.
          </h2>
          <p className="mt-4 text-base text-[#475569] dark:text-[#94A3B8]">
            Technical domains where I design, build, and maintain full-stack
            web applications, backend APIs, and AI automation workflows.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {service.number}
                  </span>
                  <ServiceVisual type={service.visualType} />
                </div>

                <h3 className="font-editorial mt-5 text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] text-[#334155] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

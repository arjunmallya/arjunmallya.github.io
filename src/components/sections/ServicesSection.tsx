import { SERVICES } from '@/data/services';
import { ServiceItem } from '@/types/portfolio';

function ServiceVisual({ type }: { type: ServiceItem['visualType'] }) {
  switch (type) {
    case 'automation':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="6" y="18" width="22" height="20" rx="5" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <path d="M28 28H48M48 28L64 14M48 28L64 42" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="64" y="6" width="22" height="16" rx="4" stroke="#0284C7" strokeWidth="1.5" fill="#F0F9FF" />
          <rect x="64" y="34" width="22" height="16" rx="4" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <circle cx="104" cy="28" r="8" stroke="#0F172A" strokeWidth="1.5" fill="#FFFFFF" />
          <path d="M86 14L96 24M86 42L96 32" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
    case 'webapp':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="104" height="40" rx="6" stroke="#CBD5E1" strokeWidth="1.5" fill="#F8FAFC" />
          <path d="M8 18H112" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="16" y="24" width="28" height="18" rx="3" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <rect x="50" y="24" width="52" height="7" rx="2" fill="#CBD5E1" fillOpacity="0.6" />
          <rect x="50" y="35" width="36" height="7" rx="2" fill="#2563EB" fillOpacity="0.25" />
        </svg>
      );
    case 'saas':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="14" y="24" width="92" height="24" rx="5" stroke="#CBD5E1" strokeWidth="1.5" fill="#F8FAFC" />
          <rect x="24" y="15" width="72" height="24" rx="5" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <rect x="34" y="6" width="52" height="24" rx="5" stroke="#0284C7" strokeWidth="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <circle cx="20" cy="28" r="10" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <circle cx="60" cy="14" r="7" stroke="#0284C7" strokeWidth="1.5" fill="#F0F9FF" />
          <circle cx="60" cy="42" r="7" stroke="#94A3B8" strokeWidth="1.5" fill="#F8FAFC" />
          <circle cx="100" cy="28" r="10" stroke="#0F172A" strokeWidth="1.5" fill="#FFFFFF" />
          <path d="M29 24L53 16M29 32L53 40M67 16L91 24M67 40L91 32" stroke="#2563EB" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'crm':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="28" height="36" rx="4" stroke="#CBD5E1" strokeWidth="1.5" fill="#F8FAFC" />
          <rect x="46" y="10" width="28" height="36" rx="4" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <rect x="82" y="10" width="28" height="36" rx="4" stroke="#0284C7" strokeWidth="1.5" fill="#F0F9FF" />
          <path d="M16 20H32M52 20H68M52 28H64M88 20H104" stroke="#1E293B" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'chatbot':
      return (
        <svg viewBox="0 0 120 56" className="h-11 w-24" fill="none" aria-hidden="true">
          <rect x="12" y="10" width="54" height="22" rx="8" stroke="#2563EB" strokeWidth="1.5" fill="#EFF6FF" />
          <rect x="54" y="26" width="54" height="22" rx="8" stroke="#0284C7" strokeWidth="1.5" fill="#FFFFFF" />
          <circle cx="28" cy="21" r="2" fill="#2563EB" />
          <circle cx="38" cy="21" r="2" fill="#2563EB" />
          <circle cx="48" cy="21" r="2" fill="#2563EB" />
        </svg>
      );
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[#E2E8F0] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            04 / Core Capabilities
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.12] text-[#0F172A] sm:text-4xl lg:text-5xl">
            Areas of Engineering Focus.
          </h2>
          <p className="mt-4 text-base text-[#475569]">
            Technical domains where I design, build, and maintain full-stack
            web applications, backend APIs, and AI automation workflows.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#2563EB]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#2563EB]">
                    {service.number}
                  </span>
                  <ServiceVisual type={service.visualType} />
                </div>

                <h3 className="font-editorial mt-5 text-xl font-bold text-[#0F172A]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] text-[#334155]"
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

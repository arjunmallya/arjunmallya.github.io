import { SERVICES } from '@/data/services';
import { ServiceItem } from '@/types/portfolio';
import { TiltCard } from '@/components/ui/TiltCard';

function ServiceVisual({ type }: { type: ServiceItem['visualType'] }) {
  switch (type) {
    case 'automation':
      return (
        <svg viewBox="0 0 120 56" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="6" y="18" width="22" height="20" rx="5" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M28 28H48M48 28L64 14M48 28L64 42" stroke="#94A3B8" strokeOpacity="0.55" strokeWidth="1.5" />
          <rect x="64" y="6" width="22" height="16" rx="4" stroke="#D8B37C" strokeOpacity="0.7" strokeWidth="1.5" />
          <rect x="64" y="34" width="22" height="16" rx="4" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="104" cy="28" r="8" stroke="#F8FAFC" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M86 14L96 24M86 42L96 32" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );
    case 'webapp':
      return (
        <svg viewBox="0 0 120 56" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="104" height="40" rx="6" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M8 18H112" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="16" y="24" width="28" height="18" rx="3" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.5" />
          <rect x="50" y="24" width="52" height="7" rx="2" fill="#FFFFFF" fillOpacity="0.12" />
          <rect x="50" y="35" width="36" height="7" rx="2" fill="#D8B37C" fillOpacity="0.28" />
        </svg>
      );
    case 'saas':
      return (
        <svg viewBox="0 0 120 56" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="14" y="24" width="92" height="24" rx="5" stroke="#94A3B8" strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x="24" y="15" width="72" height="24" rx="5" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.5" fill="#080A0F" />
          <rect x="34" y="6" width="52" height="24" rx="5" stroke="#D8B37C" strokeOpacity="0.8" strokeWidth="1.5" fill="#0D1017" />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 120 56" className="h-12 w-28" fill="none" aria-hidden="true">
          <circle cx="20" cy="28" r="10" stroke="#38BDF8" strokeOpacity="0.75" strokeWidth="1.5" />
          <circle cx="60" cy="14" r="7" stroke="#D8B37C" strokeOpacity="0.75" strokeWidth="1.5" />
          <circle cx="60" cy="42" r="7" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle cx="100" cy="28" r="10" stroke="#F8FAFC" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M29 24L53 16M29 32L53 40M67 16L91 24M67 40L91 32" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'crm':
      return (
        <svg viewBox="0 0 120 56" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="28" height="36" rx="4" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="46" y="10" width="28" height="36" rx="4" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="82" y="10" width="28" height="36" rx="4" stroke="#D8B37C" strokeOpacity="0.75" strokeWidth="1.5" />
          <path d="M16 20H32M52 20H68M52 28H64M88 20H104" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'chatbot':
      return (
        <svg viewBox="0 0 120 56" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="12" y="10" width="54" height="22" rx="8" stroke="#38BDF8" strokeOpacity="0.75" strokeWidth="1.5" />
          <rect x="54" y="26" width="54" height="22" rx="8" stroke="#D8B37C" strokeOpacity="0.75" strokeWidth="1.5" fill="#080A0F" />
          <circle cx="28" cy="21" r="2" fill="#38BDF8" />
          <circle cx="38" cy="21" r="2" fill="#38BDF8" />
          <circle cx="48" cy="21" r="2" fill="#38BDF8" />
        </svg>
      );
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="gsap-reveal max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300">
            04 / What I Build
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.08] text-bone-50 sm:text-5xl">
            Capabilities Engineered for Leverage.
          </h2>
          <p className="mt-4 text-base text-bone-400">
            From intelligent automation systems to custom SaaS platforms—every
            engagement focuses on measurable operational clarity and clean
            engineering.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <TiltCard
              key={service.id}
              className="surface-panel group flex flex-col justify-between rounded-3xl p-6 transition-colors hover:border-titanium-400/35"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-bone-500">
                    {service.number}
                  </span>
                  <div className="opacity-85 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100">
                    <ServiceVisual type={service.visualType} />
                  </div>
                </div>

                <h3 className="font-editorial mt-5 text-xl font-bold text-bone-50">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-bone-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

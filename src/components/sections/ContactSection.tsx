import { ArrowUpRight, Linkedin, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/data/profile';

const CONTACT_LINKS = [
  {
    label: 'LinkedIn',
    sublabel: 'Professional Profile',
    href: SITE_CONFIG.contact.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Email',
    sublabel: SITE_CONFIG.contact.email,
    href: `mailto:${SITE_CONFIG.contact.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: SITE_CONFIG.contact.phone,
    sublabel: 'Contact Number',
    href: SITE_CONFIG.contact.phoneHref,
    icon: Phone,
    external: false,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-white py-16 transition-colors duration-200 dark:bg-[#0B1120] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-6 shadow-[0_24px_48px_-16px_rgba(30,58,138,0.35)] dark:border dark:border-[#1E3A8A]/70 dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#93C5FD]">
              06 / Contact
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#DBEAFE]">
              Open to full-stack development and AI automation engineering
              roles. Feel free to reach out directly via any of the channels
              below.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="group flex min-h-[76px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/15 bg-white px-4 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-md dark:border-[#1E3A8A]/70 dark:bg-[#0F172A] dark:hover:border-[#60A5FA]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:border-[#1E3A8A] dark:bg-[#172554]/80 dark:text-[#60A5FA] dark:group-hover:bg-[#2563EB] dark:group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                        {item.sublabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#2563EB] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

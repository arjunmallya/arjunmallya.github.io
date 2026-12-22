import { SITE_CONFIG } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-8 transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
            {SITE_CONFIG.roleTitle}
          </p>
        </div>

        <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
          © {year} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import { SITE_CONFIG } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#0F172A]">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-0.5 text-xs text-[#475569]">
            {SITE_CONFIG.roleTitle}
          </p>
        </div>

        <p className="font-mono text-xs text-[#64748B]">
          © {year} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

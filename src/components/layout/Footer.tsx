import { SITE_CONFIG } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-obsidian-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-bold text-bone-50">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-0.5 text-xs text-bone-400">
            {SITE_CONFIG.roleTitle}
          </p>
        </div>

        <p className="font-mono text-[11px] text-bone-500">
          © {year} {SITE_CONFIG.name}. Engineered with React, Three.js &amp; GSAP.
        </p>
      </div>
    </footer>
  );
}

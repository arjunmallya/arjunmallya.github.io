import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SceneBoundary } from '@/components/three/SceneBoundary';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));

export function HeroSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = usePrefersReducedMotion();
  const [mountScene, setMountScene] = useState(false);

  useEffect(() => {
    // Defer WebGL scene mount slightly after initial paint for fast FCP
    const timer = window.setTimeout(() => setMountScene(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian-950 pt-24 pb-16"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(56,189,248,0.11),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(216,179,124,0.06),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[length:48px_48px] opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      {/* Lazy-Loaded 3D Hero Canvas */}
      {mountScene && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <HeroScene isMobile={isMobile} reducedMotion={reducedMotion} />
          </Suspense>
        </SceneBoundary>
      )}

      {/* Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Availability + Eyebrow */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian-900/80 px-3.5 py-1.5 text-xs font-medium text-bone-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {SITE_CONFIG.availabilityText}
            </span>
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300"
          >
            {SITE_CONFIG.eyebrow}
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial mt-4 text-4xl font-extrabold leading-[1.03] text-bone-50 sm:text-6xl lg:text-[4.25rem]"
          >
            Engineering Digital Experiences.{' '}
            <span className="text-gradient-titanium">
              Automating What&apos;s Next.
            </span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-bone-200/85 sm:text-lg"
          >
            {SITE_CONFIG.subheadline}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-bone-50 px-7 py-3.5 text-sm font-semibold text-obsidian-950 transition-all hover:bg-titanium-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-obsidian-900/75 px-7 py-3.5 text-sm font-medium text-bone-100 backdrop-blur-md transition-all hover:border-titanium-400/50 hover:bg-obsidian-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400"
            >
              <span>Let&apos;s Build Something</span>
              <ArrowUpRight className="h-4 w-4 text-titanium-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>

          {/* Social Links & Identity Bar */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6"
          >
            <div className="flex items-center gap-3">
              {[
                {
                  href: SITE_CONFIG.contact.github,
                  label: 'GitHub',
                  icon: Github,
                },
                {
                  href: SITE_CONFIG.contact.linkedin,
                  label: 'LinkedIn',
                  icon: Linkedin,
                },
                {
                  href: SITE_CONFIG.contact.instagram,
                  label: 'Instagram',
                  icon: Instagram,
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-bone-400 transition-colors hover:border-titanium-400/40 hover:text-bone-50"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <div className="h-4 w-px bg-white/10 hidden sm:block" />

            <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-bone-400">
              {SITE_CONFIG.identities.map((identity) => (
                <span key={identity}>{identity}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

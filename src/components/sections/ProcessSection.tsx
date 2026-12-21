import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '@/data/process';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        },
      );

      gsap.from('.process-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="gsap-reveal max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300">
            05 / Engineering Methodology
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.08] text-bone-50 sm:text-5xl">
            From Ambiguity to Production.
          </h2>
          <p className="mt-4 text-base text-bone-400">
            A structured, transparent workflow designed to de-risk technical
            decisions and ship durable systems.
          </p>
        </div>

        {/* Desktop Animated Progress Rail */}
        <div className="relative mt-14 hidden lg:block">
          <div className="h-px w-full bg-white/10" />
          <div
            ref={lineRef}
            className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-titanium-400 via-champagne-300 to-titanium-300"
          />
        </div>

        {/* Timeline Steps */}
        <div className="mt-10 grid gap-5 lg:mt-8 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="process-card relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-obsidian-900/65 p-5 transition-colors hover:border-titanium-400/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-titanium-300">
                    {step.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                </div>
                <h3 className="font-editorial mt-4 text-xl font-bold text-bone-50">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-bone-400">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-champagne-300">
                  {step.output}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

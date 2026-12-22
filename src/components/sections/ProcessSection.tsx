import { PROCESS_STEPS } from '@/data/process';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#E2E8F0] bg-[#F4F7FB] py-16 transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
            05 / Engineering Methodology
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.12] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            From Ambiguity to Production.
          </h2>
          <p className="mt-4 text-base text-[#475569] dark:text-[#94A3B8]">
            A structured, transparent workflow designed to de-risk technical
            decisions and ship durable systems.
          </p>
        </div>

        {/* Clean Progress Line on Desktop */}
        <div className="mt-12 hidden h-px w-full bg-[#CBD5E1] dark:bg-[#1E293B] lg:block" />

        {/* Process Steps */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="surface-card flex flex-col justify-between rounded-xl p-5 transition-colors hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {step.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                </div>
                <h3 className="font-editorial mt-4 text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#1D4ED8] dark:text-[#93C5FD]">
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

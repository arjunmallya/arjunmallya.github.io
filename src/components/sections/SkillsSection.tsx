import { useState } from 'react';
import { SKILL_GROUPS } from '@/data/skills';

export function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>('frontend');
  const [hoveredTech, setHoveredTech] = useState<{
    name: string;
    role: string;
    groupTitle: string;
    connectedTo: string[];
  } | null>(null);

  const activeGroup =
    SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];

  const highlightedGroups = hoveredTech
    ? hoveredTech.connectedTo
    : [activeGroupId];

  return (
    <section
      id="expertise"
      className="border-b border-[#E2E8F0] bg-[#F4F7FB] py-16 transition-colors duration-200 dark:border-[#1E293B] dark:bg-[#0F172A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
              03 / Technology Architecture
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.12] text-[#0F172A] dark:text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Production Stack &amp; Connected Capabilities.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Select or hover any layer to trace how frontend interfaces, backend
            services, databases, AI orchestration, and cloud infrastructure
            connect in production.
          </p>
        </div>

        {/* Interactive Connection Telemetry Bar */}
        <div className="mt-8 flex flex-col justify-between gap-3 rounded-xl border border-[#BFDBFE] bg-white px-4 py-3.5 shadow-sm dark:border-[#1E3A8A] dark:bg-[#162033] sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA] sm:mt-0" />
            <span className="font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC]">
              {hoveredTech
                ? `${hoveredTech.name} (${hoveredTech.groupTitle}) — ${hoveredTech.role}`
                : `${activeGroup.title} Layer — ${activeGroup.description}`}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            <span>Bridges:</span>
            {highlightedGroups.map((gid) => {
              const target = SKILL_GROUPS.find((g) => g.id === gid);
              return (
                <span
                  key={gid}
                  className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-medium text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#172554]/70 dark:text-[#93C5FD]"
                >
                  {target?.title ?? gid}
                </span>
              );
            })}
          </div>
        </div>

        {/* 5-Layer Architecture Grid */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const isSelected = activeGroupId === group.id;
            const isConnected = highlightedGroups.includes(group.id);
            const isBlue = group.accent === 'titanium';

            return (
              <div
                key={group.id}
                onClick={() => setActiveGroupId(group.id)}
                className={`group cursor-pointer rounded-2xl border p-6 transition-all ${
                  idx === 3 ? 'md:col-span-2 lg:col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-[#2563EB] bg-white shadow-[0_12px_32px_-16px_rgba(37,99,235,0.22)] ring-1 ring-[#2563EB]/20 dark:border-[#3B82F6] dark:bg-[#162033] dark:shadow-[0_16px_36px_-18px_rgba(37,99,235,0.35)] dark:ring-[#3B82F6]/30'
                    : isConnected
                      ? 'border-[#93C5FD] bg-white shadow-sm dark:border-[#2563EB]/70 dark:bg-[#162033]'
                      : 'border-[#E2E8F0] bg-white/85 hover:border-[#93C5FD] hover:bg-white dark:border-[#1E293B] dark:bg-[#162033]/80 dark:hover:border-[#3B82F6]/60 dark:hover:bg-[#162033]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      Layer 0{idx + 1}
                    </span>
                    <h3 className="font-editorial mt-1 text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {group.title}
                    </h3>
                  </div>
                  <span
                    className={`mt-1 h-2.5 w-2.5 rounded-full ${
                      isSelected || isConnected ? 'opacity-100' : 'opacity-40'
                    } ${isBlue ? 'bg-[#2563EB] dark:bg-[#3B82F6]' : 'bg-[#0284C7] dark:bg-[#38BDF8]'}`}
                  />
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <button
                      key={tech.name}
                      type="button"
                      onMouseEnter={() =>
                        setHoveredTech({
                          name: tech.name,
                          role: tech.role,
                          groupTitle: group.title,
                          connectedTo: tech.connectedTo,
                        })
                      }
                      onMouseLeave={() => setHoveredTech(null)}
                      onFocus={() =>
                        setHoveredTech({
                          name: tech.name,
                          role: tech.role,
                          groupTitle: group.title,
                          connectedTo: tech.connectedTo,
                        })
                      }
                      onBlur={() => setHoveredTech(null)}
                      className="flex min-h-[38px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left text-xs font-medium text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#E2E8F0] dark:hover:border-[#3B82F6] dark:hover:bg-[#172554]/70 dark:hover:text-[#93C5FD]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                      <span>{tech.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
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
      className="relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="gsap-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300">
              03 / Technology Architecture
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-[1.08] text-bone-50 sm:text-5xl">
              Production Stack &amp; Connected Capabilities.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-bone-400">
            Select or hover any layer to trace how frontend interfaces, backend
            services, databases, AI orchestration, and cloud infrastructure
            connect in production.
          </p>
        </div>

        {/* Interactive Connection Telemetry Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-obsidian-900/75 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-titanium-400" />
            <span className="font-mono text-xs text-bone-200">
              {hoveredTech
                ? `${hoveredTech.name} (${hoveredTech.groupTitle}) — ${hoveredTech.role}`
                : `${activeGroup.title} Layer — ${activeGroup.description}`}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-bone-400">
            <span>Bridges:</span>
            {highlightedGroups.map((gid) => {
              const target = SKILL_GROUPS.find((g) => g.id === gid);
              return (
                <span
                  key={gid}
                  className="rounded-md border border-titanium-400/30 bg-titanium-400/10 px-2 py-0.5 text-titanium-300"
                >
                  {target?.title ?? gid}
                </span>
              );
            })}
          </div>
        </div>

        {/* 5-Layer Interactive Architecture Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const isSelected = activeGroupId === group.id;
            const isConnected = highlightedGroups.includes(group.id);
            const isTitanium = group.accent === 'titanium';

            return (
              <motion.div
                key={group.id}
                onClick={() => setActiveGroupId(group.id)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`group relative cursor-pointer rounded-3xl border p-6 transition-all duration-300 ${
                  idx === 3 ? 'lg:col-span-2' : ''
                } ${
                  isSelected
                    ? isTitanium
                      ? 'border-titanium-400/50 bg-obsidian-900 shadow-[0_20px_50px_-24px_rgba(56,189,248,0.25)]'
                      : 'border-champagne-400/50 bg-obsidian-900 shadow-[0_20px_50px_-24px_rgba(216,179,124,0.22)]'
                    : isConnected
                      ? 'border-white/20 bg-obsidian-900/80'
                      : 'border-white/[0.07] bg-obsidian-900/45 hover:border-white/15'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-bone-500">
                      Layer 0{idx + 1}
                    </span>
                    <h3 className="font-editorial mt-1 text-xl font-bold text-bone-50">
                      {group.title}
                    </h3>
                  </div>
                  <span
                    className={`mt-1 h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
                      isSelected || isConnected ? 'scale-125' : 'opacity-40'
                    } ${isTitanium ? 'bg-titanium-400' : 'bg-champagne-400'}`}
                  />
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-bone-400">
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
                      className="group/pill flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-left transition-all hover:border-titanium-400/50 hover:bg-titanium-400/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white/30 transition-colors group-hover/pill:bg-titanium-300" />
                      <span className="text-xs font-medium text-bone-100">
                        {tech.name}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ECOSYSTEM_MODULES } from '../../lib/constants';
import { Cpu, Database, Network, Activity, ShieldCheck, ArrowRight } from 'lucide-react';
import { EcosystemHubGraphic, HF_EASE_OUT } from '../motion/HyperMotionGraphics';

const iconMap: Record<string, typeof Cpu> = {
  Cpu,
  Database,
  Network,
  Activity,
  ShieldCheck,
};

export function EcosystemSpatial() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(ECOSYSTEM_MODULES[0].id);
  const selected = ECOSYSTEM_MODULES.find((m) => m.id === selectedId) || ECOSYSTEM_MODULES[0];
  const SelectedIcon = iconMap[selected.icon] || Cpu;

  return (
    <section id="integrations" className="py-20 md:py-24 bg-[var(--bg)]">
      <div id="industries" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[var(--accent)] mb-2">
              Integration and customisation
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-[var(--ink)] leading-[1.08]">
              Your ecosystem, connected
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Every business runs differently. Tantriks connects voice AI with your existing applications, APIs, n8n automation pipelines, and core processes.
            </p>
            <p className="text-sm font-medium text-[var(--accent)]">
              AI designed to work directly with your business systems.
            </p>
          </div>
        </div>

        {/* Interactive Hub-and-Spoke SVG Motion Diagram + Detail Inspector */}
        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Selector Column */}
            <div className="lg:col-span-5 divide-y divide-[var(--border)] border-b lg:border-b-0 lg:border-r border-[var(--border)]">
              {ECOSYSTEM_MODULES.map((module) => {
                const Icon = iconMap[module.icon] || Cpu;
                const isSelected = module.id === selectedId;
                return (
                  <button
                    key={module.id}
                    type="button"
                    onClick={() => setSelectedId(module.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-soft)]'
                        : 'hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                            : 'bg-[var(--bg)] text-[var(--ink-secondary)] border-[var(--border)]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[var(--accent)]">
                          {module.category}
                        </div>
                        <div className="text-base font-bold font-display text-[var(--ink)] truncate">
                          {module.title}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isSelected ? 'text-[var(--accent)] translate-x-0.5' : 'text-[var(--ink-muted)]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Animated Hub Diagram + Inspector */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <EcosystemHubGraphic
                items={ECOSYSTEM_MODULES}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.16, ease: HF_EASE_OUT }}
                  className="space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)]">
                        <SelectedIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        {selected.category}
                      </span>
                      <span className="text-xs font-mono text-[var(--ink-muted)]">
                        Application: <strong className="text-[var(--ink)]">{selected.latency}</strong>
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold font-display text-[var(--ink)]">
                      {selected.title}
                    </h3>

                    <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-[58ch]">
                      {selected.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]">
                      <div className="text-xs text-[var(--ink-muted)]">Core engine</div>
                      <div className="text-sm font-bold text-[var(--ink)] mt-0.5">Tantriks Voice AI</div>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]">
                      <div className="text-xs text-[var(--ink-muted)]">Target layer</div>
                      <div className="text-sm font-bold text-[var(--ink)] mt-0.5">{selected.stats}</div>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]">
                      <div className="text-xs text-[var(--ink-muted)]">Response mode</div>
                      <div className="text-sm font-bold font-mono text-[var(--accent)] mt-0.5">{selected.latency}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

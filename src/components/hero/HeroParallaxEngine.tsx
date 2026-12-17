import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Mic, GitBranch, Database, Pause, Play, Check } from 'lucide-react';
import {
  VoiceWaveformGraphic,
  HF_EASE_OUT,
  HF_SPRING_SETTLE,
} from '../motion/HyperMotionGraphics';

interface ScenarioSpec {
  id: 'inbound' | 'verification' | 'support';
  label: string;
  steps: {
    title: string;
    detail: string;
    badge?: string;
    kind: 'speech' | 'workflow' | 'crm';
  }[];
  traceCmd: string;
}

const SCENARIOS: ScenarioSpec[] = [
  {
    id: 'inbound',
    label: 'Inbound reception',
    steps: [
      {
        title: 'Speech stream',
        detail: 'Live inbound voice intake and caller intent capture',
        badge: '12 ms',
        kind: 'speech',
      },
      {
        title: 'n8n workflow',
        detail: 'Intent routing and business rule checks',
        kind: 'workflow',
      },
      {
        title: 'CRM and ERP update',
        detail: 'Account lookup and call routing sync',
        badge: '200 OK',
        kind: 'crm',
      },
    ],
    traceCmd: 'tantriks.routeInbound({ intent: "appointment", n8nSync: true })',
  },
  {
    id: 'verification',
    label: 'Verification call',
    steps: [
      {
        title: 'Speech stream',
        detail: 'Automated outbound confirmation voice dialogue',
        badge: '14 ms',
        kind: 'speech',
      },
      {
        title: 'n8n workflow',
        detail: 'Policy verification and status branching',
        kind: 'workflow',
      },
      {
        title: 'CRM and ERP update',
        detail: 'Verified customer record and webhook dispatch',
        badge: 'Verified',
        kind: 'crm',
      },
    ],
    traceCmd: 'tantriks.verifyCall({ channel: "voice", webhook: "confirmed" })',
  },
  {
    id: 'support',
    label: 'Customer support',
    steps: [
      {
        title: 'Speech stream',
        detail: 'Natural conversation with domain terminology',
        badge: '15 ms',
        kind: 'speech',
      },
      {
        title: 'n8n workflow',
        detail: 'Ticket lookup and multi-step escalation rules',
        kind: 'workflow',
      },
      {
        title: 'CRM and ERP update',
        detail: 'Structured call summary logged to team dashboard',
        badge: 'Logged',
        kind: 'crm',
      },
    ],
    traceCmd: 'tantriks.syncSupport({ ticket: "updated", summary: "saved" })',
  },
];

export function HeroParallaxEngine() {
  const prefersReduced = useReducedMotion();
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % 3);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced]);

  const currentScenario = SCENARIOS[scenarioIndex];

  const handleScenarioSelect = (idx: number) => {
    setScenarioIndex(idx);
    setActiveStepIndex(0);
  };

  const getStepIcon = (kind: 'speech' | 'workflow' | 'crm') => {
    if (kind === 'speech') return Mic;
    if (kind === 'workflow') return GitBranch;
    return Database;
  };

  return (
    <div
      className="rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] overflow-hidden"
      role="region"
      aria-label="Voice Workflow Simulator"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <h2 className="text-base sm:text-lg font-bold font-display text-[var(--ink)]">
            Voice Workflow Simulator
          </h2>
          <VoiceWaveformGraphic
            active={!isPaused}
            height={22}
            className="hidden sm:block w-24 text-[var(--accent)]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-[var(--accent-soft)] text-xs font-medium text-[var(--accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            {isPaused ? 'Paused' : 'Live trace'}
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume workflow trace' : 'Pause workflow trace'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Scenario Selector Tabs with sliding pill */}
      <div
        role="tablist"
        aria-label="Voice workflow scenarios"
        className="flex flex-wrap items-center gap-1.5 px-5 py-3.5 border-b border-[var(--border)]"
      >
        {SCENARIOS.map((scenario, idx) => {
          const isSelected = scenarioIndex === idx;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleScenarioSelect(idx)}
              className={`relative px-3.5 min-h-[36px] rounded-[2px] text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="heroScenarioPill"
                  transition={prefersReduced ? { duration: 0 } : HF_SPRING_SETTLE}
                  className="absolute inset-0 rounded-[2px] bg-[var(--accent-soft)] border border-[var(--accent)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{scenario.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Execution Pipeline */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScenario.id}
            initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.16, ease: HF_EASE_OUT }}
            className="relative pl-6 space-y-4"
          >
            {/* Base vertical track + animated progress fill */}
            <div
              className="absolute left-2 top-6 bottom-6 w-px bg-[var(--border-strong)]"
              aria-hidden="true"
            />
            <motion.div
              className="absolute left-2 top-6 bottom-6 w-[2px] -ml-[0.5px] bg-[var(--accent)] origin-top"
              initial={false}
              animate={{ scaleY: (activeStepIndex + 1) / 3 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: HF_EASE_OUT }}
              aria-hidden="true"
            />

            {currentScenario.steps.map((step, idx) => {
              const Icon = getStepIcon(step.kind);
              const isActive = activeStepIndex === idx;

              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => {
                    setActiveStepIndex(idx);
                    setIsPaused(true);
                  }}
                  className={`relative w-full text-left flex items-start gap-3.5 p-3 rounded-lg transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--surface-elevated)] border-[var(--accent)]/40'
                      : 'bg-transparent border-transparent hover:bg-[var(--surface-elevated)]/60'
                  }`}
                >
                  <motion.span
                    animate={{
                      scale: isActive ? 1.25 : 1,
                      backgroundColor: isActive ? 'var(--accent)' : 'var(--border-strong)',
                    }}
                    transition={prefersReduced ? { duration: 0 } : { duration: 0.2 }}
                    className="absolute -left-[20px] top-6 w-2.5 h-2.5 rounded-[2px] border-2 border-[var(--surface)]"
                    aria-hidden="true"
                  />

                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                        : 'bg-[var(--bg)] text-[var(--ink-secondary)] border-[var(--border)]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm sm:text-base font-bold font-display text-[var(--ink)]">
                        {step.title}
                      </span>
                      {step.badge && (
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] text-[11px] font-mono font-medium ${
                            step.kind === 'crm'
                              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {step.kind === 'crm' && <Check className="w-3 h-3" aria-hidden="true" />}
                          {step.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--ink-muted)] mt-0.5">
                      {step.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Single-line Execution Trace */}
        <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs font-mono text-[var(--ink-muted)]">
          <code className="truncate text-[var(--ink-secondary)]">{currentScenario.traceCmd}</code>
          <span className="shrink-0 text-[var(--accent)] font-medium">Tantriks Cloud</span>
        </div>
      </div>
    </div>
  );
}

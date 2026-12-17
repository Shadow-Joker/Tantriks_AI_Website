import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Play, Pause } from 'lucide-react';
import { TANTRIKS_SERVICES } from '../../lib/constants';
import {
  CapabilityBannerGraphic,
  VoiceWaveformGraphic,
  HF_EASE_OUT,
  HF_SPRING_SETTLE,
} from '../motion/HyperMotionGraphics';

type StudioTab = 'voice' | 'integration' | 'platform';

export function ProductRevealStudio() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<StudioTab>('voice');
  const [demoWaveActive, setDemoWaveActive] = useState(true);

  const voiceServices = [
    TANTRIKS_SERVICES[0],
    TANTRIKS_SERVICES[6],
    TANTRIKS_SERVICES[7],
    TANTRIKS_SERVICES[8],
  ];

  const integrationServices = [
    TANTRIKS_SERVICES[1],
    TANTRIKS_SERVICES[3],
    TANTRIKS_SERVICES[5],
    TANTRIKS_SERVICES[9],
  ];

  const platformServices = [
    TANTRIKS_SERVICES[2],
    TANTRIKS_SERVICES[10],
    TANTRIKS_SERVICES[4],
    TANTRIKS_SERVICES[11],
  ];

  const currentServices =
    activeTab === 'voice'
      ? voiceServices
      : activeTab === 'integration'
      ? integrationServices
      : platformServices;

  const summaryItems =
    activeTab === 'voice'
      ? ['Context-aware speech actions', 'Connected to existing tools', 'Inbound and outbound calls']
      : activeTab === 'integration'
      ? ['n8n cross-system pipelines', 'Real-time API lookup', 'Full operational visibility']
      : ['Dedicated Tantriks Cloud hosting', 'Limited-period hands-on demo', '21-day deployment pathway'];

  const tabs: { id: StudioTab; label: string }[] = [
    { id: 'voice', label: 'Voice interactions' },
    { id: 'integration', label: 'Workflows and n8n' },
    { id: 'platform', label: 'Infrastructure and delivery' },
  ];

  return (
    <section id="product" className="py-20 md:py-24 bg-[var(--bg)]">
      <div id="services" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[var(--accent)] mb-2">
              Our voice AI product
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-[var(--ink)] leading-[1.08]">
              Intelligent voice systems built for your workflow
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Our voice AI solutions do far more than reply to speech. They run inside your business workflows and connect directly with the systems your organization already relies on.
            </p>
            <p className="text-sm font-medium text-[var(--accent)]">
              Built and hosted on Tantriks infrastructure for the exact problem you need to solve.
            </p>
          </div>
        </div>

        {/* Clean Tabbed Capability Specification with Sliding Pill & Inline Motion Graphic */}
        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] overflow-hidden mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-4 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
            <div
              role="tablist"
              aria-label="Voice AI capability groups"
              className="flex flex-wrap items-center gap-1.5"
            >
              {tabs.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 min-h-[38px] rounded-[2px] text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[var(--accent-ink)] font-semibold'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="productTabPill"
                        transition={prefersReduced ? { duration: 0 } : HF_SPRING_SETTLE}
                        className="absolute inset-0 rounded-[2px] bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <CapabilityBannerGraphic tab={activeTab} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.18, ease: HF_EASE_OUT }}
              className="divide-y divide-[var(--border)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
                <div className="divide-y divide-[var(--border)]">
                  {currentServices.slice(0, 2).map((service) => (
                    <div key={service.id} className="p-6 sm:p-8 space-y-2.5">
                      <span className="inline-block text-xs font-medium text-[var(--accent)]">
                        {service.tag}
                      </span>
                      <h3 className="text-xl font-bold font-display text-[var(--ink)]">
                        {service.title}
                      </h3>
                      <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {currentServices.slice(2, 4).map((service) => (
                    <div key={service.id} className="p-6 sm:p-8 space-y-2.5">
                      <span className="inline-block text-xs font-medium text-[var(--accent)]">
                        {service.tag}
                      </span>
                      <h3 className="text-xl font-bold font-display text-[var(--ink)]">
                        {service.title}
                      </h3>
                      <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-6 py-4 bg-[var(--surface-elevated)] flex flex-wrap items-center gap-x-8 gap-y-2">
                {summaryItems.map((item) => (
                  <div key={item} className="inline-flex items-center gap-2 text-sm text-[var(--ink-secondary)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hands-On Demonstration Block with Interactive Waveform Preview */}
        <div
          id="demo"
          className="rounded-2xl p-6 sm:p-10 bg-[var(--bg-alt)] border border-[var(--border-strong)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-sm font-medium text-[var(--accent)]">
                  Experience it before you commit
                </p>
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[2px] bg-[var(--surface)] border border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setDemoWaveActive((prev) => !prev)}
                    aria-label={demoWaveActive ? 'Pause audio waveform preview' : 'Play audio waveform preview'}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] cursor-pointer"
                  >
                    {demoWaveActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                  </button>
                  <VoiceWaveformGraphic
                    active={demoWaveActive}
                    height={18}
                    className="w-24 text-[var(--accent)]"
                  />
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[var(--ink)] tracking-tight">
                Get hands-on with our voice AI
              </h3>
              <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-[64ch]">
                Choosing a voice AI solution requires direct evaluation beyond a slide deck. We provide prospective clients with access to a live demonstration to test voice interactions and explore selected features firsthand.
              </p>
              <p className="text-base text-[var(--ink)] font-medium max-w-[64ch]">
                Demo access runs for a limited period so your team can evaluate call quality and identify how a custom build fits your requirements.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href="mailto:info@tantriks.co.in?subject=Voice%20AI%20Demo%20Access%20Request"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[2px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] active:scale-[0.98] text-[var(--accent-ink)] font-semibold text-sm transition-all duration-150"
              >
                <span>Request demo access</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#pathway"
                className="inline-flex items-center justify-center h-12 px-6 rounded-[2px] border border-[var(--border-strong)] hover:border-[var(--accent)] active:scale-[0.98] text-[var(--ink)] font-semibold text-sm transition-all bg-[var(--surface)]"
              >
                See 21-day pathway
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

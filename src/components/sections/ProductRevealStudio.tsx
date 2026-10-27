import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Layers,
  Cpu,
  Activity,
  CheckCircle,
  Database,
  TrendingUp,
  Radio,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { TANTRIKS_SERVICES } from '../../lib/constants';

export function ProductRevealStudio() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<'voice' | 'integration' | 'platform'>('voice');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  // Perspective and scale reveal animation
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.4, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);

  // Slices from TANTRIKS_SERVICES for each tab
  const voiceServices = [
    TANTRIKS_SERVICES[0], // Intelligent Voice AI Systems
    TANTRIKS_SERVICES[6], // Verification Call Automation
    TANTRIKS_SERVICES[7], // Customer Service Voice Agents
    TANTRIKS_SERVICES[8], // Inbound Call Routing & Reception
  ];

  const integrationServices = [
    TANTRIKS_SERVICES[1], // n8n Workflow Automation
    TANTRIKS_SERVICES[3], // API & Webhook Connectivity
    TANTRIKS_SERVICES[5], // Bespoke Workflow Systems
    TANTRIKS_SERVICES[9], // Supporting Web Interfaces & Dashboards
  ];

  const platformServices = [
    TANTRIKS_SERVICES[2], // Tantriks Cloud Infrastructure
    TANTRIKS_SERVICES[10], // Deep Behavioural Customisation
    TANTRIKS_SERVICES[4], // Hands-On Demonstration Access
    TANTRIKS_SERVICES[11], // 21-Day Accelerated Deployment
  ];

  return (
    <section
      id="product"
      ref={containerRef}
      className="relative py-24 md:py-36 overflow-hidden border-t border-[#4D694E]/15"
    >
      {/* Anchor for backward compatibility */}
      <div id="services" className="sr-only" />

      {/* Soft atmospheric mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient-studio pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Section 2 from draft */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4D694E]/15 border border-[#4D694E]/30 text-[#2B3E2C] font-semibold text-xs font-mono uppercase tracking-widest mb-4">
            <Radio className="w-3.5 h-3.5 text-[#4D694E] animate-pulse" />
            Our Voice AI Product
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-display tracking-tight text-[#2B3E2C] mb-6 text-glow-section">
            More Than a Voice. An Intelligent System.
          </h2>
          <p className="text-base sm:text-lg text-[#2B3E2C]/85 leading-relaxed max-w-[65ch] mx-auto">
            Our voice AI solutions are built to do more than simply respond to speech. They are designed to become part of your business workflows, enabling intelligent voice interactions that connect with the systems and processes your organisation already relies on.
          </p>
          <p className="text-xs sm:text-sm text-[#4D694E] font-medium mt-3 italic">
            Developed and hosted on Tantriks infrastructure — built for the specific problem you need to solve.
          </p>
        </div>

        {/* 3D Perspective Reveal Wrapper */}
        <motion.div
          style={{
            scale: prefersReduced ? 1 : scale,
            opacity: prefersReduced ? 1 : opacity,
            rotateX: prefersReduced ? 0 : rotateX,
            transformPerspective: 1400,
          }}
          className="relative rounded-3xl overflow-hidden glass-panel-elevated border border-[#4D694E]/25 shadow-[0_40px_100px_rgba(43,62,44,0.12)] mb-20"
        >
          {/* Studio Chrome Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 bg-[#F4E7C5]/95 border-b border-[#4D694E]/20">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-[#4D694E]" />
              </div>
              <div className="h-4 w-px bg-[#4D694E]/20 mx-1" />
              <span className="text-xs font-mono font-medium text-[#2B3E2C]/85">
                tantriks-ai // voice-ai-architecture // tailored-solutions
              </span>
            </div>

            {/* Studio Navigation Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 self-start sm:self-auto">
              <button
                onClick={() => setActiveTab('voice')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === 'voice'
                    ? 'bg-[#4D694E] text-[#FFF3D5] shadow-sm font-bold'
                    : 'text-[#2B3E2C]/75 hover:text-[#2B3E2C]'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Voice Interactions</span>
              </button>

              <button
                onClick={() => setActiveTab('integration')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === 'integration'
                    ? 'bg-[#4D694E] text-[#FFF3D5] shadow-sm font-bold'
                    : 'text-[#2B3E2C]/75 hover:text-[#2B3E2C]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Workflows &amp; n8n</span>
              </button>

              <button
                onClick={() => setActiveTab('platform')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === 'platform'
                    ? 'bg-[#4D694E] text-[#FFF3D5] shadow-sm font-bold'
                    : 'text-[#2B3E2C]/75 hover:text-[#2B3E2C]'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Infrastructure &amp; Delivery</span>
              </button>
            </div>
          </div>

          {/* Studio Body */}
          <div className="p-6 md:p-8 bg-gradient-to-b from-[#FFF3D5] to-[#F4E7C5]">
            {activeTab === 'voice' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
                  {voiceServices.map((service, idx) => (
                    <div
                      key={service.id}
                      className="p-5 rounded-2xl bg-[#FFF3D5] border border-[#4D694E]/25 hover:border-[#4D694E]/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#4D694E] font-bold mb-2.5">
                          <span>MODULE 0{idx + 1}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#4D694E]/10 text-[10px] text-[#2B3E2C] font-semibold">
                            {service.tag}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#2B3E2C] mb-2">{service.title}</h4>
                        <p className="text-xs text-[#2B3E2C]/85 leading-relaxed">{service.description}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#4D694E]/15 text-[10px] font-mono text-[#4D694E] font-semibold flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-[#4D694E]" />
                        <span>Natural Conversational Dynamics</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom capability highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#4D694E]/20">
                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">SPEECH TO ACTION</div>
                      <div className="text-sm font-bold text-[#2B3E2C]">Context-Aware Voice AI</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">BUSINESS WORKFLOWS</div>
                      <div className="text-sm font-bold text-[#4D694E]">Connected to Existing Tools</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">ACCESSIBILITY</div>
                      <div className="text-sm font-bold text-[#2B3E2C]">Inbound &amp; Outbound Calls</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'integration' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {integrationServices.map((service, idx) => (
                    <div
                      key={service.id}
                      className="p-5 rounded-2xl bg-[#FFF3D5] border border-[#4D694E]/25 hover:border-[#4D694E]/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#4D694E] font-bold mb-2.5">
                          <span>MODULE 0{idx + 5}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#4D694E]/10 text-[10px] text-[#2B3E2C] font-semibold">
                            {service.tag}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#2B3E2C] mb-2">{service.title}</h4>
                        <p className="text-xs text-[#2B3E2C]/85 leading-relaxed">{service.description}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#4D694E]/15 text-[10px] font-mono text-[#4D694E] font-semibold flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-[#4D694E]" />
                        <span>Multi-System Automated Flows</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#4D694E]/20">
                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">N8N ECOSYSTEM</div>
                      <div className="text-sm font-bold text-[#2B3E2C]">Cross-System Automation</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">API CONNECTIVITY</div>
                      <div className="text-sm font-bold text-[#4D694E]">Real-Time Data Retrieval</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">SUPPORTING INTERFACES</div>
                      <div className="text-sm font-bold text-[#2B3E2C]">Full Operational Visibility</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'platform' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {platformServices.map((service, idx) => (
                    <div
                      key={service.id}
                      className="p-5 rounded-2xl bg-[#FFF3D5] border border-[#4D694E]/25 hover:border-[#4D694E]/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#4D694E] font-bold mb-2.5">
                          <span>MODULE 0{idx + 9}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#4D694E]/10 text-[10px] text-[#2B3E2C] font-semibold">
                            {service.tag}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#2B3E2C] mb-2">{service.title}</h4>
                        <p className="text-xs text-[#2B3E2C]/85 leading-relaxed">{service.description}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#4D694E]/15 text-[10px] font-mono text-[#4D694E] font-semibold flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-[#4D694E]" />
                        <span>Tantriks Infrastructure</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#4D694E]/20">
                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">TANTRIKS INFRASTRUCTURE</div>
                      <div className="text-sm font-bold text-[#2B3E2C]">Dedicated &amp; Hosted Securely</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">DEMO EXPERIENCE</div>
                      <div className="text-sm font-bold text-[#4D694E]">Limited-Period Hands-On</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFF3D5] border border-[#4D694E]/20 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#4D694E]/15 border border-[#4D694E]/30 flex items-center justify-center text-[#4D694E] shrink-0">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#2B3E2C]/70 font-mono">ACCELERATED PACE</div>
                      <div className="text-sm font-bold text-[#2B3E2C]">21-Day Deployment Pathway</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Section 4: Experience It Before You Commit */}
        <div
          id="demo"
          className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#4D694E]/15 via-[#FFF3D5] to-[#4D694E]/10 border-2 border-[#4D694E]/35 shadow-[0_20px_60px_rgba(43,62,44,0.1)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#4D694E]/10 rounded-full blur-3xl -z-10 pointer-events-none" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4D694E]/20 text-[#2B3E2C] text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#4D694E]" />
                Experience It Before You Commit
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold font-display text-[#2B3E2C] tracking-tight">
                Get Hands-On With Our Voice AI.
              </h3>
              <p className="text-sm sm:text-base text-[#2B3E2C]/85 leading-relaxed">
                Choosing a voice AI solution should involve more than a presentation or a promise. That&apos;s why we provide prospective clients with access to a demonstration of our technology, allowing them to experience its voice interactions and explore selected functionality firsthand.
              </p>
              <p className="text-xs sm:text-sm text-[#4D694E] font-semibold">
                Demo access is available for a limited period, giving you an opportunity to evaluate the experience, understand the possibilities and identify how a customised solution could fit your requirements.
              </p>
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2B3E2C]/75 pt-1">
                Explore the technology &bull; Understand the potential &bull; Start with a real experience
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[240px]">
              <a
                href="mailto:info@tantriks.co.in?subject=Voice%20AI%20Demo%20Access%20Request"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#4D694E] hover:bg-[#3d533e] text-[#FFF3D5] font-semibold text-sm transition-all shadow-md hover:shadow-lg group"
              >
                <span>Request Demo Access</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#pathway"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#4D694E]/30 hover:border-[#4D694E]/60 text-[#2B3E2C] font-semibold text-xs transition-colors bg-[#FFF3D5]/60 text-center"
              >
                See 21-Day Pathway
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

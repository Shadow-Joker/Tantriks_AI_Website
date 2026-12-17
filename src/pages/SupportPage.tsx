import { useState, useMemo } from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import {
  Search,
  ChevronDown,
  Mail,
  HelpCircle,
  ArrowLeft,
  Sparkles,
  Rocket,
  KeyRound,
  Bot,
  CreditCard,
  Wrench,
  X,
} from 'lucide-react';
import { Link } from '../router/Link';

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Getting Started',
    question: 'How do I get started with Tantriks AI?',
    answer:
      'Getting started begins with an initial conversation. Reach out through our contact page or email us directly at info@tantriks.co.in. We explore your operational requirements, discuss voice AI integration possibilities, and move towards a substantive deployment pathway within 21 days.',
  },
  {
    id: 'faq-2',
    category: 'Getting Started',
    question: 'How can I contact support?',
    answer:
      'You can reach our support and client services team directly by emailing info@tantriks.co.in. We prioritize production incident reports and inquiries from active client deployments.',
  },
  {
    id: 'faq-3',
    category: 'Account & Access',
    question: 'How do I reset my password?',
    answer:
      'If you have client portal access, navigate to our Password Reset page (/reset-password), submit your registered business email address, and follow the secure verification link sent to your inbox to establish a new password.',
  },
  {
    id: 'faq-4',
    category: 'Account & Access',
    question: 'How can I manage my account?',
    answer:
      'Account configurations, API keys, and workspace credentials can be managed through your custom-deployed Tantriks AI administrative dashboard. If you need administrative permission adjustments, contact your dedicated account lead or email support.',
  },
  {
    id: 'faq-5',
    category: 'Account & Access',
    question: 'How do I manage my cookie preferences?',
    answer:
      'You can adjust or revoke your cookie settings at any time by visiting our dedicated Cookie Preferences portal (/cookie-preferences). Choices are persisted directly in your browser without interrupting site usage.',
  },
  {
    id: 'faq-6',
    category: 'Billing & Payments',
    question: 'How do refunds and cancellations work?',
    answer:
      'Refunds and cancellations are handled in accordance with our Refund & Cancellation Policy (/refund-cancellation). Because custom engineering projects require allocated technical resources, evaluations are made based on milestone progress and contract terms.',
  },
  {
    id: 'faq-7',
    category: 'AI & Automation',
    question: 'What types of AI agents does Tantriks AI build?',
    answer:
      'We build voice assistants and receptionists, conversational chatbots, automated verification callers, agricultural helplines, lead qualification engines, n8n multi-system workflows, document understanding pipelines, and enterprise software systems.',
  },
  {
    id: 'faq-8',
    category: 'AI & Automation',
    question: 'Can Tantriks AI integrate with our existing ERP or CRM?',
    answer:
      'Yes. Our custom systems are built around your current software stack and connect directly with legacy databases, custom APIs, webhooks, and third-party SaaS tools.',
  },
  {
    id: 'faq-9',
    category: 'Technical Support',
    question: 'How does Tantriks AI handle system uptime and latency?',
    answer:
      'Our systems use redundancy, multi-model fallbacks, and high-concurrency execution layers to maintain consistent low-latency response times for critical operations.',
  },
  {
    id: 'faq-10',
    category: 'General Questions',
    question: 'Is Tantriks AI a generic AI wrapper?',
    answer:
      'No. Tantriks AI builds custom voice systems, automation pipelines, and software architectures tailored to the specific workflows of your business.',
  },
];

const CATEGORIES = [
  { name: 'All Categories', icon: HelpCircle },
  { name: 'Getting Started', icon: Rocket },
  { name: 'Account & Access', icon: KeyRound },
  { name: 'AI & Automation', icon: Bot },
  { name: 'Billing & Payments', icon: CreditCard },
  { name: 'Technical Support', icon: Wrench },
  { name: 'General Questions', icon: Sparkles },
];

export function SupportPage() {
  usePageMetadata(
    'Support',
    'Find answers, get support, or talk to the Tantriks AI team.'
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [expandedId, setExpandedId] = useState<string | null>(FAQ_DATA[0].id);

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Categories' || item.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3">
            Support Center
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
            How can we help?
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
            Find answers, get support, or talk to the Tantriks AI team.
          </p>

          {/* Search Input */}
          <div className="relative mt-8">
            <label htmlFor="support-search" className="sr-only">
              Search help articles
            </label>
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--accent)]">
              <Search className="w-5 h-5" aria-hidden="true" />
            </div>
            <input
              id="support-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help..."
              className="w-full h-12 pl-12 pr-11 rounded-xl bg-[var(--surface)] border border-[var(--border-strong)] text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="group" aria-label="Filter support topics by category">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-2 px-4 min-h-[44px] rounded-[2px] text-xs font-semibold transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                    : 'bg-[var(--surface)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] border-[var(--border-strong)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* FAQs */}
        <div className="space-y-3 mb-14">
          {filteredFaqs.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]">
              <p className="text-sm font-mono text-[var(--ink-muted)] mb-3">
                No matching answers found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Categories');
                }}
                className="text-sm font-semibold text-[var(--accent)] underline underline-offset-4 cursor-pointer min-h-[44px] px-3"
              >
                Clear search filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = expandedId === faq.id;
              const panelId = `${faq.id}-panel`;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--bg-alt)] transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold block">
                        {faq.category}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold font-display text-[var(--ink)]">
                        {faq.question}
                      </h2>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-lg bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-6 pt-4 text-[15px] text-[var(--ink-secondary)] leading-relaxed border-t border-[var(--border)] bg-[var(--bg)]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom CTA Card */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[var(--bg-alt)] border border-[var(--border-strong)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold font-display text-[var(--ink)] mb-1.5">
              Still need help?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-lg">
              Talk to our support team. We&apos;re here to assist with any custom engineering or platform questions.
            </p>
          </div>
          <a
            href="mailto:info@tantriks.co.in"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}

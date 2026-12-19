import type { FeatureChapter, EcosystemModule } from '../types';

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Voice AI Product', href: '#product' },
  { label: 'Ecosystem & n8n', href: '#integrations' },
  { label: '21-Day Pathway', href: '#pathway' },
  { label: 'Why Tantriks', href: '#why-tantriks' },
  { label: 'Contact', href: '/contact-us' },
];

export const HOW_WE_WORK_STEPS: FeatureChapter[] = [
  {
    id: 'first-contact',
    headline: 'First contact',
    tagline: 'Step 01: Workflow and requirement discovery',
    description:
      'We study how your business runs today, map your operational bottlenecks, and define the exact task your voice AI must handle.',
    metrics: [
      { label: 'Timeline', value: 'Days 1 to 3' },
      { label: 'Focus', value: 'Workflows' },
    ],
    accentColor: '#111111',
  },
  {
    id: 'architect',
    headline: 'Architect',
    tagline: 'Step 02: Tailored voice AI and infrastructure',
    description:
      'From the speech models to Tantriks Cloud hosting, we design a dedicated voice system built around your exact use case and access rules.',
    metrics: [
      { label: 'Architecture', value: 'Dedicated' },
      { label: 'Hosting', value: 'Tantriks Cloud' },
    ],
    accentColor: '#244A2D',
  },
  {
    id: 'integrate',
    headline: 'Integrate',
    tagline: 'Step 03: Ecosystem and n8n automation connectivity',
    description:
      'We connect your voice AI to existing applications, APIs, n8n automation flows, and internal processes so every call updates your systems in real time.',
    metrics: [
      { label: 'Integrations', value: 'n8n + APIs' },
      { label: 'Sync', value: 'Real time' },
    ],
    accentColor: '#111111',
  },
  {
    id: 'experience',
    headline: 'Experience',
    tagline: 'Step 04: Hands-on demonstration before commitment',
    description:
      'Prospective clients receive limited-period access to a live demonstration to test voice interactions and evaluate core capabilities firsthand.',
    metrics: [
      { label: 'Access', value: 'Hands-on demo' },
      { label: 'Period', value: 'Limited trial' },
    ],
    accentColor: '#244A2D',
  },
  {
    id: 'deployment-discussions',
    headline: '21-day pathway',
    tagline: 'Step 05: Substantive deployment discussions',
    description:
      'We bring prospective clients from initial conversation to substantive deployment discussions within 21 days of first contact.',
    metrics: [
      { label: 'Pace', value: '21 days' },
      { label: 'Outcome', value: 'Deployment plan' },
    ],
    accentColor: '#111111',
  },
];

export const FEATURE_CHAPTERS = HOW_WE_WORK_STEPS;

export const INDUSTRY_MODULES: EcosystemModule[] = [
  {
    id: 'core-apps',
    title: 'Applications and databases',
    category: 'Ecosystem',
    description:
      'Voice AI runs alongside your CRM, ERP, customer databases, and daily operational software.',
    latency: 'Real-time sync',
    status: 'operational',
    icon: 'Database',
    stats: 'Core systems',
  },
  {
    id: 'n8n-automation',
    title: 'n8n workflow automation',
    category: 'Integration',
    description:
      'Use n8n inside the integration stack to connect multi-step automated workflows, background jobs, and cross-system triggers.',
    latency: 'Event-driven',
    status: 'operational',
    icon: 'Network',
    stats: 'n8n pipelines',
  },
  {
    id: 'custom-apis',
    title: 'Custom APIs and webhooks',
    category: 'Connectivity',
    description:
      'Two-way API connections let the voice AI fetch live account records, run transactions, and trigger internal actions during a call.',
    latency: 'Under 15 ms',
    status: 'operational',
    icon: 'Cpu',
    stats: 'Two-way APIs',
  },
  {
    id: 'tailored-interfaces',
    title: 'Deep customisation and interfaces',
    category: 'Customisation',
    description:
      'Custom system behavior, conversational tone, web dashboards, and supporting interfaces shaped around your operating environment.',
    latency: 'Custom fit',
    status: 'operational',
    icon: 'ShieldCheck',
    stats: 'Client-specific',
  },
];

export const ECOSYSTEM_MODULES = INDUSTRY_MODULES;

export const WHY_TANTRIKS_DIFFERENTIATORS = [
  {
    title: 'Tailored voice AI',
    description:
      'Built around the way your business works instead of forcing your team to adapt to a generic voice product.',
    highlight: 'Dedicated architecture',
  },
  {
    title: 'Connected to operations',
    description:
      'An intelligent voice system wired directly into your existing workflows, databases, and internal processes.',
    highlight: 'Workflow-integrated',
  },
  {
    title: 'Deep integration with n8n and APIs',
    description:
      'Direct system connectivity across business applications, custom APIs, and n8n automation pipelines.',
    highlight: 'Ecosystem connected',
  },
  {
    title: 'Hands-on demo access',
    description:
      'Test live voice interactions and selected capabilities directly before committing to a full build.',
    highlight: 'Live demonstration',
  },
  {
    title: '21-day deployment pathway',
    description:
      'We move quickly from initial contact to substantive deployment discussions within 21 days.',
    highlight: '21-day pace',
  },
];

export const TANTRIKS_SERVICES = [
  {
    id: 's01',
    title: 'Intelligent voice AI systems',
    description:
      'Voice AI built directly into your business workflows for natural voice interactions connected to your existing tools.',
    tag: 'Voice AI core',
  },
  {
    id: 's02',
    title: 'n8n workflow automation',
    description:
      'Workflow automation that links applications, APIs, and business processes through n8n triggers fired from live voice calls.',
    tag: 'n8n and APIs',
  },
  {
    id: 's03',
    title: 'Tantriks Cloud infrastructure',
    description:
      'Developed and hosted on Tantriks infrastructure with access, data controls, and capabilities shaped around your use case.',
    tag: 'Infrastructure',
  },
  {
    id: 's04',
    title: 'API and webhook connectivity',
    description:
      'Two-way API connectivity linking voice AI to your CRM, ERP, and databases for live data lookup and record updates.',
    tag: 'Connectivity',
  },
  {
    id: 's05',
    title: 'Hands-on demonstration access',
    description:
      'Limited-period interactive demonstration access so prospective clients can test the voice technology and evaluate real behavior.',
    tag: 'Hands-on demo',
  },
  {
    id: 's06',
    title: 'Custom workflow systems',
    description:
      'Custom-engineered software built for the exact operational problem you need to solve without rigid off-the-shelf limits.',
    tag: 'Custom fit',
  },
  {
    id: 's07',
    title: 'Verification call automation',
    description:
      'Automated verification calls, customer check-ins, and transactional voice flows that cut manual follow-up work.',
    tag: 'Voice operations',
  },
  {
    id: 's08',
    title: 'Customer service voice agents',
    description:
      'Voice agents that handle customer inquiries, resolve support requests, and write structured call summaries back to your team.',
    tag: 'Customer support',
  },
  {
    id: 's09',
    title: 'Inbound call routing and reception',
    description:
      'Voice receptionists that identify caller intent, answer routine questions, and route calls straight into the right queue.',
    tag: 'Inbound voice',
  },
  {
    id: 's10',
    title: 'Supporting web interfaces and dashboards',
    description:
      'Custom web interfaces and dashboards built for call logs, operational visibility, analytics, and system controls.',
    tag: 'Supporting UI',
  },
  {
    id: 's11',
    title: 'Behavioural customisation',
    description:
      'Conversational tone, domain terminology, and dialogue flows tuned to match your team and customers.',
    tag: 'Custom behaviour',
  },
  {
    id: 's12',
    title: '21-day deployment pathway',
    description:
      'Rapid engineering cadence moving from initial discovery to substantive deployment discussions within 21 days of first contact.',
    tag: '21-day pathway',
  },
];

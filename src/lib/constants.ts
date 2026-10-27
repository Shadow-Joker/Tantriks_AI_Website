import type { FeatureChapter, EcosystemModule } from '../types';

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Voice AI Product', href: '#product' },
  { label: 'Ecosystem & n8n', href: '#integrations' },
  { label: '21-Day Pathway', href: '#pathway' },
  { label: 'Why Tantriks', href: '#why-tantriks' },
  { label: 'Contact', href: '#contact' },
];

export const HOW_WE_WORK_STEPS: FeatureChapter[] = [
  {
    id: 'first-contact',
    headline: 'First Contact.',
    tagline: 'Step 01: Workflow & requirement discovery',
    description: 'We explore how your business operates, unpacking unique workflows, operational bottlenecks, and the specific problem your voice AI needs to solve.',
    metrics: [
      { label: 'Timeline', value: 'Days 1-3' },
      { label: 'Focus', value: 'Workflows' },
    ],
    accentColor: '#4D694E',
  },
  {
    id: 'architect',
    headline: 'Architect.',
    tagline: 'Step 02: Tailored voice AI & infrastructure',
    description: 'From the underlying AI models to Tantriks infrastructure, we architect a tailored voice system shaped around your specific use case and requirements.',
    metrics: [
      { label: 'Architecture', value: 'Bespoke' },
      { label: 'Hosting', value: 'Tantriks Cloud' },
    ],
    accentColor: '#2B3E2C',
  },
  {
    id: 'integrate',
    headline: 'Integrate.',
    tagline: 'Step 03: Ecosystem & n8n automation connectivity',
    description: 'We connect your voice AI to existing applications, APIs, automation platforms like n8n, and internal processes to ensure seamless workflow synchronization.',
    metrics: [
      { label: 'Integrations', value: 'n8n + APIs' },
      { label: 'Fit', value: 'Natural' },
    ],
    accentColor: '#4D694E',
  },
  {
    id: 'experience',
    headline: 'Experience.',
    tagline: 'Step 04: Hands-on demonstration before commitment',
    description: 'Prospective clients receive access to a hands-on demonstration, experiencing voice interactions and exploring selected functionality firsthand.',
    metrics: [
      { label: 'Trial', value: 'Hands-On' },
      { label: 'Access', value: 'Limited Period' },
    ],
    accentColor: '#364C37',
  },
  {
    id: 'deployment-discussions',
    headline: '21-Day Pathway.',
    tagline: 'Step 05: Substantive deployment discussions',
    description: 'We aim to bring you from initial conversation to substantive, deployment-stage discussions within 21 days of first contact, with a clearly defined pathway.',
    metrics: [
      { label: 'Speed', value: '21 Days' },
      { label: 'Outcome', value: 'Deployment Roadmap' },
    ],
    accentColor: '#4D694E',
  },
];

// Alias for backwards compatibility with FeatureStorySticky imports
export const FEATURE_CHAPTERS = HOW_WE_WORK_STEPS;

export const INDUSTRY_MODULES: EcosystemModule[] = [
  {
    id: 'core-apps',
    title: 'Applications & Databases',
    category: 'Ecosystem',
    description: 'Voice AI working alongside your CRM, ERP, customer databases, and operational software that your organization already relies on.',
    latency: 'Real-Time Sync',
    status: 'operational',
    icon: 'Database',
    stats: 'Core Systems',
  },
  {
    id: 'n8n-automation',
    title: 'n8n Workflow Automation',
    category: 'Integration',
    description: 'Using n8n as part of our integration ecosystem to connect multi-step automated workflows, background tasks, and cross-system triggers.',
    latency: 'Event-Driven',
    status: 'operational',
    icon: 'Network',
    stats: 'n8n Pipelines',
  },
  {
    id: 'custom-apis',
    title: 'Custom APIs & Webhooks',
    category: 'Connectivity',
    description: 'Bidirectional API connectivity allowing voice AI to fetch live account data, execute transactions, and trigger business actions in real time.',
    latency: 'Sub-15ms',
    status: 'operational',
    icon: 'Cpu',
    stats: 'Two-Way APIs',
  },
  {
    id: 'tailored-interfaces',
    title: 'Deep Customisation & Interfaces',
    category: 'Customisation',
    description: 'Tailored system behavior, conversational personality, custom web dashboards, and supporting interfaces shaped for your exact operational environment.',
    latency: 'Tailored Fit',
    status: 'operational',
    icon: 'ShieldCheck',
    stats: 'Client-Specific',
  },
];

// Alias for EcosystemSpatial
export const ECOSYSTEM_MODULES = INDUSTRY_MODULES;

export const WHY_TANTRIKS_DIFFERENTIATORS = [
  {
    title: 'Tailored Voice AI',
    description: 'Designed around the way your business works rather than forcing you to adapt to a generic, one-size-fits-all voice tool.',
    highlight: 'Bespoke Architecture',
  },
  {
    title: 'More Than a Voice',
    description: 'An intelligent system that connects with your existing business workflows, databases, and operational processes.',
    highlight: 'Workflow-Integrated',
  },
  {
    title: 'Extensive Integration & n8n',
    description: 'Deep system integration across applications, APIs, and automation platforms like n8n to connect multi-step business logic.',
    highlight: 'Ecosystem Connected',
  },
  {
    title: 'Hands-On Demo Access',
    description: 'Experience voice interactions and explore selected functionality firsthand before making any commitment.',
    highlight: 'Live Demonstration',
  },
  {
    title: '21-Day Deployment Pathway',
    description: 'We move fast. We aim to bring you from first contact to substantive deployment-stage discussions in 21 days.',
    highlight: 'Accelerated Pace',
  },
];

export const TANTRIKS_SERVICES = [
  {
    id: 's01',
    title: 'Intelligent Voice AI Systems',
    description: 'Voice AI solutions built to become part of your business workflows, enabling natural, intelligent voice interactions that connect with your existing tools.',
    tag: 'Voice AI Core',
  },
  {
    id: 's02',
    title: 'n8n Workflow Automation',
    description: 'Extensive workflow automation connecting applications, APIs, and business processes using n8n to execute multi-step logic from voice triggers.',
    tag: 'n8n & APIs',
  },
  {
    id: 's03',
    title: 'Tantriks Cloud Infrastructure',
    description: 'Developed and securely hosted on Tantriks infrastructure, with access, data governance, and functionality shaped around your intended use case.',
    tag: 'Infrastructure',
  },
  {
    id: 's04',
    title: 'API & Webhook Connectivity',
    description: 'Seamless two-way API connectivity linking voice AI to your internal CRM, ERP, and databases for real-time information retrieval and updates.',
    tag: 'Connectivity',
  },
  {
    id: 's05',
    title: 'Hands-On Demonstration Access',
    description: 'Limited-period interactive demonstration access allowing prospective clients to experience the voice technology and evaluate real capabilities.',
    tag: 'Hands-On Demo',
  },
  {
    id: 's06',
    title: 'Bespoke Workflow Systems',
    description: 'Custom-engineered solutions built for the specific problem you need to solve, avoiding the constraints of rigid off-the-shelf software.',
    tag: 'Tailored Fit',
  },
  {
    id: 's07',
    title: 'Verification Call Automation',
    description: 'Automated verification, customer check-ins, and transactional calling workflows that eliminate manual friction and speed up operations.',
    tag: 'Voice Operations',
  },
  {
    id: 's08',
    title: 'Customer Service Voice Agents',
    description: 'Intelligent voice agents capable of handling complex customer inquiries, providing support, and syncing conversation summaries with your team.',
    tag: 'Customer Support',
  },
  {
    id: 's09',
    title: 'Inbound Call Routing & Reception',
    description: 'Smart voice receptionists that understand caller intent, answer common questions, and route calls accurately into your business processes.',
    tag: 'Inbound Voice',
  },
  {
    id: 's10',
    title: 'Supporting Web Interfaces & Dashboards',
    description: 'Custom supporting interfaces and dashboards built to provide full visibility, call logs, analytics, and control over your voice AI system.',
    tag: 'Supporting Interfaces',
  },
  {
    id: 's11',
    title: 'Deep Behavioural Customisation',
    description: 'Fine-tuned conversational behavior, tone, domain terminology, and interaction flows designed around your organizational culture.',
    tag: 'Custom Behaviour',
  },
  {
    id: 's12',
    title: '21-Day Accelerated Deployment',
    description: 'Our rapid development methodology brings you from initial discovery to substantive deployment-stage discussions in 21 days of first contact.',
    tag: '21-Day Pathway',
  },
];

import type { LucideIcon } from 'lucide-react';
import {
  Compass,
  Route,
  PlayCircle,
  Sparkles,
  PhoneIncoming,
  ShieldCheck,
  Headphones,
  Workflow,
  Cloud,
  LayoutDashboard,
  Stethoscope,
  Building2,
  Landmark,
  ShoppingBag,
  BedDouble,
  Truck,
  FlaskConical,
  Hammer,
  Rocket,
  Plug,
  Network,
  Handshake,
  Info,
  HelpCircle,
  LifeBuoy,
  FileText,
  Mail,
} from 'lucide-react';

export interface MenuLink {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export interface MenuGroup {
  heading: string;
  links: MenuLink[];
}

export interface NavCategory {
  label: string;
  /** Section id on the landing page that this category scrolls to. */
  sectionId: string;
  /** Short line shown in the menu's side panel. */
  summary: string;
  groups: MenuGroup[];
}

/** Mega-menu categories, in the order they appear in the navbar and on the page. */
export const NAV_CATEGORIES: NavCategory[] = [
  {
    label: 'Explore',
    sectionId: 'explore',
    summary: 'See what Tantriks voice AI is, how it works and why teams choose it.',
    groups: [
      {
        heading: 'Get oriented',
        links: [
          { label: 'Overview', description: 'Voice AI built around your business', href: '#explore', icon: Compass },
          { label: 'Why a custom build', description: 'Where off-the-shelf voice tools fall short', href: '#about', icon: Sparkles },
          { label: 'Live demo', description: 'Try a voice workflow in the browser', href: '#demo', icon: PlayCircle },
          { label: 'The 21-day pathway', description: 'From first call to a deployment plan', href: '#pathway', icon: Route },
        ],
      },
    ],
  },
  {
    label: 'Products',
    sectionId: 'products',
    summary: 'Voice agents and the platform pieces that connect them to your systems.',
    groups: [
      {
        heading: 'Voice agents',
        links: [
          { label: 'Voice receptionist', description: 'Answer, qualify and route inbound calls', href: '#product-reception', icon: PhoneIncoming },
          { label: 'Verification calls', description: 'Automated check-ins and confirmations', href: '#product-verification', icon: ShieldCheck },
          { label: 'Support agent', description: 'Resolve routine requests and log summaries', href: '#product-support', icon: Headphones },
        ],
      },
      {
        heading: 'Platform',
        links: [
          { label: 'n8n automation', description: 'Trigger workflows from live calls', href: '#product-automation', icon: Workflow },
          { label: 'Tantriks Cloud', description: 'Dedicated hosting and access controls', href: '#product-cloud', icon: Cloud },
          { label: 'Dashboards', description: 'Call logs, analytics and controls', href: '#product-dashboards', icon: LayoutDashboard },
        ],
      },
    ],
  },
  {
    label: 'Solutions',
    sectionId: 'solutions',
    summary: 'How voice AI fits the work of different teams and industries.',
    groups: [
      {
        heading: 'By industry',
        links: [
          { label: 'Clinics and healthcare', description: 'Appointments, reminders, intake', href: '#solution-health', icon: Stethoscope },
          { label: 'Real estate', description: 'Lead qualification and site visits', href: '#solution-realestate', icon: Building2 },
          { label: 'Finance and lending', description: 'Verification and payment follow-ups', href: '#solution-finance', icon: Landmark },
        ],
      },
      {
        heading: '',
        links: [
          { label: 'Retail and e-commerce', description: 'Order status and returns', href: '#solution-retail', icon: ShoppingBag },
          { label: 'Hospitality', description: 'Bookings and guest requests', href: '#solution-hospitality', icon: BedDouble },
          { label: 'Logistics', description: 'Delivery confirmation and dispatch', href: '#solution-logistics', icon: Truck },
        ],
      },
    ],
  },
  {
    label: 'Pricing',
    sectionId: 'pricing',
    summary: 'Every build is quoted for its scope. Start with a demo before committing.',
    groups: [
      {
        heading: 'Ways to start',
        links: [
          { label: 'Demo access', description: 'Limited-period hands-on trial', href: '#pricing', icon: FlaskConical },
          { label: 'Pilot build', description: 'One workflow, connected and live', href: '#pricing', icon: Hammer },
          { label: 'Full deployment', description: 'Multiple agents across your operations', href: '#pricing', icon: Rocket },
        ],
      },
    ],
  },
  {
    label: 'Partners',
    sectionId: 'partners',
    summary: 'The tools we connect to, and how to build with us.',
    groups: [
      {
        heading: 'Ecosystem',
        links: [
          { label: 'Integrations', description: 'CRM, ERP, databases and APIs', href: '#partners', icon: Plug },
          { label: 'n8n workflows', description: 'Multi-step automation pipelines', href: '#partners', icon: Network },
          { label: 'Partner with us', description: 'Agencies and system integrators', href: '/contact-us', icon: Handshake },
        ],
      },
    ],
  },
  {
    label: 'More',
    sectionId: 'more',
    summary: 'Company details, answers and help.',
    groups: [
      {
        heading: 'Company',
        links: [
          { label: 'Why Tantriks', description: 'What makes the approach different', href: '#why-tantriks', icon: Info },
          { label: 'FAQ', description: 'Common questions, answered', href: '#faq', icon: HelpCircle },
          { label: 'Contact us', description: 'Tell us what you want to build', href: '/contact-us', icon: Mail },
          { label: 'Support', description: 'Get help with a deployment', href: '/support', icon: LifeBuoy },
          { label: 'Legal', description: 'Privacy, terms and refunds', href: '/privacy-policy', icon: FileText },
        ],
      },
    ],
  },
];

/** Flat list used by the search dialog. */
export const SEARCH_INDEX = NAV_CATEGORIES.flatMap((cat) =>
  cat.groups.flatMap((g) => g.links.map((l) => ({ ...l, category: cat.label })))
);

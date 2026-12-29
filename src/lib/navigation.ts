import type { LucideIcon } from 'lucide-react';
import {
  AudioLines,
  Route,
  Workflow,
  Stethoscope,
  Building2,
  Wrench,
  IndianRupee,
  HelpCircle,
  Info,
  Users,
  Quote,
  Landmark,
  Mail,
  LifeBuoy,
  FileText,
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

/** Menu categories, in the order they appear in the menu and on the page. */
export const NAV_CATEGORIES: NavCategory[] = [
  {
    label: 'Product',
    sectionId: 'products',
    summary: 'A voice AI platform that completes the work a conversation creates.',
    groups: [
      {
        heading: '',
        links: [
          { label: 'What it does today', description: 'Appointments, records and languages', href: '#products', icon: AudioLines },
          { label: 'How it works', description: 'Listens, acts, records', href: '#how-it-works', icon: Route },
          { label: 'How it is built', description: 'Runs on Google Cloud', href: '#how-it-is-built', icon: Workflow },
          { label: 'Clinics', description: 'Appointment booking and records', href: '/voice-ai-for-clinics', icon: Stethoscope },
          { label: 'Real estate', description: 'Enquiries and site-visit bookings', href: '/voice-ai-for-real-estate', icon: Building2 },
          { label: 'Service businesses', description: 'Bookings and customer records', href: '/voice-ai-for-service-businesses', icon: Wrench },
        ],
      },
    ],
  },
  {
    label: 'Pricing',
    sectionId: 'pricing',
    summary: 'You pay for the time Nischitham spends in conversation.',
    groups: [
      {
        heading: '',
        links: [
          { label: '₹5 per minute', description: 'Pay for the minutes you use', href: '#pricing', icon: IndianRupee },
          { label: 'Questions', description: 'Setup, languages and connections', href: '#faq', icon: HelpCircle },
        ],
      },
    ],
  },
  {
    label: 'About',
    sectionId: 'about',
    summary: 'A technology company in Chennai.',
    groups: [
      {
        heading: '',
        links: [
          { label: 'About Tantriks', description: 'A technology company in Chennai', href: '#about', icon: Info },
          { label: 'Team', description: 'Rohan, Uday, Gaurav and Varnika', href: '#team', icon: Users },
          { label: 'Founder story', description: 'Why I started Tantriks', href: '#founder-story', icon: Quote },
          { label: 'Company details', description: 'CIN and DPIIT recognition', href: '#company-details', icon: Landmark },
        ],
      },
    ],
  },
  {
    label: 'Contact',
    sectionId: 'contact',
    summary: 'Tell us what your customers usually call about.',
    groups: [
      {
        heading: '',
        links: [
          { label: 'Contact us', description: 'Form, email and phone', href: '/contact-us', icon: Mail },
          { label: 'Support', description: 'Answers about the product and billing', href: '/support', icon: LifeBuoy },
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

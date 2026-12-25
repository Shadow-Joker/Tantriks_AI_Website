import type { LucideIcon } from 'lucide-react';
import { AudioLines, IndianRupee, Users, Mail, HelpCircle, LifeBuoy, FileText } from 'lucide-react';
import { MAIN_MENU, PRODUCT_PATH } from './site';

interface SearchItem {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export { MAIN_MENU };

/** Flat list used by the search dialog. */
export const SEARCH_INDEX: SearchItem[] = [
  { label: 'Product', description: 'Nischitham Voice', href: PRODUCT_PATH, icon: AudioLines },
  { label: 'Pricing', description: '₹5 per minute', href: `${PRODUCT_PATH}#pricing`, icon: IndianRupee },
  { label: 'Questions', description: 'Languages and connections', href: `${PRODUCT_PATH}#faq`, icon: HelpCircle },
  { label: 'About', description: 'Company, founder and team', href: '/about', icon: Users },
  { label: 'Contact', description: 'info@tantriks.co.in', href: '/contact-us', icon: Mail },
  { label: 'Support', description: 'Help and answers', href: '/support', icon: LifeBuoy },
  { label: 'Privacy Policy', description: 'Legal', href: '/privacy-policy', icon: FileText },
  { label: 'Terms & Conditions', description: 'Legal', href: '/terms-and-conditions', icon: FileText },
  { label: 'Cookie Preferences', description: 'Legal', href: '/cookie-preferences', icon: FileText },
  { label: 'Refund & Cancellation', description: 'Legal', href: '/refund-cancellation', icon: FileText },
];

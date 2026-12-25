/**
 * Site content and launch switches, from the Dec 2026 content brief
 * (tantriks-website-content.md). Copy here is published as written.
 *
 * Anything the brief left as [[waiting for Rohan]] is an empty value below, and the
 * element that needs it stays hidden until the value is filled in.
 */

export const COMPANY = {
  legalName: 'Tantriks AI Solutions Private Limited',
  shortName: 'Tantriks AI Solutions',
  incorporated: '29 October 2026',
  cin: 'U62011TN2026PTC199628',
  recognition: 'DPIIT-recognised startup',
  /** [[ROHAN TO CONFIRM THE ADDRESS CAN BE SHOWN]]: leave empty to hide the row. */
  registeredOffice: '',
  email: 'info@tantriks.co.in',
  phone: '+91 9123555456',
  phoneHref: 'tel:+919123555456',
} as const;

export const PRODUCT_NAME = 'Nischitham Voice';
export const PRODUCT_PATH = '/nischitham-voice';

/**
 * [[CALL VIDEO FILE OR LINK, 60 to 90 seconds]]. A file in /public (e.g. '/media/call.mp4')
 * or a direct .mp4/.webm URL. While empty, the video section, the "Watch a real call"
 * button and the FAQ answer that points to the recording are hidden.
 */
export const CALL_VIDEO_URL = '';
/** Optional poster image for the call video. */
export const CALL_VIDEO_POSTER = '';

/**
 * Inbound and outbound calling: publish only after both have been tested on a real
 * phone line. Set to true to show them under "What it does today".
 */
export const PHONE_LINES_TESTED = false;

export const DOES_TODAY = [
  'Books appointments during the conversation',
  'Updates your CRM or spreadsheet with the details',
  'Speaks English, Hindi, Tamil, Malayalam and Telugu',
];
export const PHONE_LINE_ABILITIES = [
  'Answers inbound calls',
  'Makes outbound calls, such as reminders and follow-ups',
];
export function doesToday(): string[] {
  return PHONE_LINES_TESTED ? [...DOES_TODAY, ...PHONE_LINE_ABILITIES] : DOES_TODAY;
}

/**
 * Real screenshots only, test data only. Each entry is shown in "See it working";
 * while the list is empty the section is hidden.
 *   1. a booking created by the agent
 *   2. the CRM or spreadsheet row it updated
 *   3. call log or dashboard, if one exists
 */
export const SCREENSHOTS: { src: string; alt: string; caption?: string }[] = [];

export const HOW_IT_WORKS = [
  { title: 'It listens.', body: 'The customer speaks normally, in their own language.' },
  { title: 'It acts.', body: 'Nischitham checks what is needed and books the appointment.' },
  { title: 'It records.', body: 'The details go into your CRM or spreadsheet, so nobody has to type them in later.' },
];

export const AUDIENCES = [
  { name: 'Clinics', use: 'appointment booking and reminders' },
  { name: 'Real estate', use: 'enquiries and site-visit bookings' },
  { name: 'Service businesses', use: 'bookings and customer follow-ups' },
];

export const PRICE = {
  heading: '₹5 per minute',
  text: 'You pay for the time Nischitham spends in conversation.',
};

export interface Faq {
  q: string;
  a: string;
  /** Only shown once the call video is published. */
  needsVideo?: boolean;
}
export const PRODUCT_FAQS: Faq[] = [
  {
    q: 'Is this a finished product or a custom project?',
    a: 'It is a product. Every customer uses the same platform, set up with their own business details.',
  },
  { q: 'Which languages does it speak?', a: 'English, Hindi, Tamil, Malayalam and Telugu.' },
  {
    q: 'What can it connect to today?',
    a: 'It can update a CRM or a spreadsheet. Ask us about the one you use.',
  },
  {
    q: 'Can I hear it before I contact you?',
    a: 'Yes. The recording on our home page shows it handling a conversation.',
    needsVideo: true,
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** [[... LINKEDIN]]: leave empty to hide the link. */
  linkedin: string;
  /** [[... PHOTO]]: a real photo in /public, or empty to show name and role only. */
  photo: string;
}
export const TEAM: TeamMember[] = [
  {
    name: 'Rohan Kumar',
    role: 'Founder, Director and CEO',
    bio: 'Leads the company and co-built Nischitham Voice. Final-year computer science student at VIT Chennai, specialising in AI and robotics.',
    linkedin: '',
    photo: '',
  },
  {
    name: 'Uday Karthik Chekuri',
    role: 'Director and Chief Client Officer',
    bio: 'Works with clients, from the first meeting to follow-up.',
    linkedin: '',
    photo: '',
  },
  {
    name: 'Gaurav RV',
    role: 'Chief Technology Officer',
    bio: 'Co-built Nischitham Voice and leads its engineering.',
    linkedin: '',
    photo: '',
  },
  {
    name: 'Varnika Sudhakar',
    role: 'Chief Growth Officer',
    bio: 'Leads communication, content and growth.',
    linkedin: '',
    photo: '',
  },
];

/** Main menu, as specified: Product, Pricing, About, Contact. */
export const MAIN_MENU = [
  { label: 'Product', href: PRODUCT_PATH },
  { label: 'Pricing', href: `${PRODUCT_PATH}#pricing` },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact-us' },
];

/** Page titles and descriptions for search and sharing. */
export const META = {
  home: {
    title: 'Nischitham Voice by Tantriks AI Solutions',
    description:
      'Nischitham Voice handles business conversations in Indian languages, books appointments and updates your records. Built in Chennai by Tantriks AI Solutions.',
  },
  product: {
    title: 'Nischitham Voice: features and pricing',
    description:
      'A voice AI platform that completes the work a conversation creates. It books appointments and updates your CRM or spreadsheet. ₹5 per minute.',
  },
  about: {
    title: 'About Tantriks AI Solutions: founder and team',
    description:
      'Tantriks AI Solutions Private Limited is a technology company in Chennai. We build Nischitham, a line of voice AI products for businesses.',
  },
  contact: {
    title: 'Contact us | Tantriks AI Solutions',
    description:
      'Tell us what your customers usually call about. We will show you how Nischitham would handle it.',
  },
};

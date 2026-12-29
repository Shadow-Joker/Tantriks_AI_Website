/**
 * One page per kind of business, for people who search for exactly that. Only abilities
 * confirmed in site.ts are described. Conversations are illustrations, labelled as examples.
 */
export interface BusinessPageContent {
  path: string;
  name: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  conversation: { who: 'customer' | 'agent'; text: string }[];
  recorded: [label: string, value: string][];
  helps: { title: string; body: string }[];
  setup: string[];
  person: { title: string; body: string };
  faqs: { q: string; a: string }[];
}

const PRICE_ANSWER = 'It is ₹5 per minute of conversation. A three-minute conversation costs ₹15.';

export const BUSINESS_PAGES: BusinessPageContent[] = [
  {
    path: '/voice-ai-for-clinics',
    name: 'Clinics',
    title: 'AI Voice Agent for Clinics: Appointment Booking | Nischitham Voice',
    description:
      'Nischitham Voice speaks with patients in English, Hindi, Tamil, Malayalam or Telugu, books the appointment and records the details. ₹5 per minute.',
    heading: 'Voice AI for clinics',
    intro:
      'Nischitham Voice speaks with your patients in their own language, books the appointment during the conversation, and adds the details to your CRM or spreadsheet.',
    conversation: [
      { who: 'customer', text: 'Can I see the doctor on Friday?' },
      { who: 'agent', text: 'Friday at 10:30 is open. Is this a check-up or a follow-up visit?' },
      { who: 'customer', text: 'A check-up.' },
      { who: 'agent', text: 'May I have your name for the booking?' },
      { who: 'customer', text: 'My name is Meena.' },
      { who: 'agent', text: 'Thank you, Meena. Your check-up is booked for Friday at 10:30.' },
    ],
    recorded: [
      ['Patient', 'Meena'],
      ['Visit', 'Check-up'],
      ['Time', 'Friday, 10:30'],
      ['Status', 'Booked'],
    ],
    helps: [
      { title: 'The front desk stays with patients', body: 'Finding a free time and writing down the details happen during the conversation, not after it.' },
      { title: 'Patients use their own language', body: 'They can speak in English, Hindi, Tamil, Malayalam or Telugu.' },
      { title: 'Every booking is written down', body: 'The name, visit and time go into your CRM or spreadsheet, so nobody has to type them in later.' },
    ],
    setup: ['Your doctors and the days they see patients', 'Your opening hours', 'The kinds of visit you offer', 'The CRM or spreadsheet you keep bookings in'],
    person: {
      title: 'What stays with your team',
      body: 'Nischitham books appointments. It does not give medical advice, and it must not be used for emergencies. Tell patients whom to contact when something is urgent.',
    },
    faqs: [
      { q: 'Which languages can patients speak?', a: 'English, Hindi, Tamil, Malayalam and Telugu.' },
      { q: 'Does it give medical advice?', a: 'No. It books appointments and records the details. Medical questions stay with your doctors and staff.' },
      { q: 'Where do the bookings go?', a: 'Into your CRM or spreadsheet. Tell us which one you use and we will tell you whether it can connect.' },
      { q: 'How much does it cost for a clinic?', a: PRICE_ANSWER },
    ],
  },
  {
    path: '/voice-ai-for-real-estate',
    name: 'Real estate',
    title: 'AI Voice Agent for Real Estate: Site Visits | Nischitham Voice',
    description:
      'Nischitham Voice answers property enquiries in English, Hindi, Tamil, Malayalam or Telugu, books the site visit and records the lead. ₹5 per minute.',
    heading: 'Voice AI for real estate',
    intro:
      'Nischitham Voice speaks with buyers and tenants about your listings, books the site visit during the conversation, and records the enquiry in your CRM or spreadsheet.',
    conversation: [
      { who: 'customer', text: 'I would like to visit the two-bedroom flat.' },
      { who: 'agent', text: 'Saturday at 11 is open. Does that suit you?' },
      { who: 'customer', text: 'Saturday works.' },
      { who: 'agent', text: 'Are you looking to buy or to rent?' },
      { who: 'customer', text: 'To buy. My name is Arjun.' },
      { who: 'agent', text: 'Thank you, Arjun. Your visit is booked for Saturday at 11.' },
    ],
    recorded: [
      ['Buyer', 'Arjun'],
      ['Property', 'Two-bedroom flat'],
      ['Visit', 'Saturday, 11:00'],
      ['Looking to', 'Buy'],
    ],
    helps: [
      { title: 'An enquiry becomes a visit', body: 'The buyer asks about a property and leaves the conversation with a day and time to see it.' },
      { title: 'Your team knows who is coming', body: 'The property, the visit time and what the person wants are recorded before the visit.' },
      { title: 'Buyers use their own language', body: 'They can speak in English, Hindi, Tamil, Malayalam or Telugu.' },
    ],
    setup: ['The properties you want it to talk about', 'The facts it may share, such as size and location', 'The days and times you show each property', 'The CRM or spreadsheet you keep leads in'],
    person: {
      title: 'What stays with your team',
      body: 'Nischitham takes the enquiry and books the visit. Showing the property, agreeing the price and checking documents stay with your people. It does not give legal or financial advice.',
    },
    faqs: [
      { q: 'Can it book a site visit?', a: 'Yes. It offers a time you have made available and books the visit during the conversation.' },
      { q: 'What does it record about each enquiry?', a: 'The details from the conversation, such as the person’s name, the property and the visit time. They go into your CRM or spreadsheet.' },
      { q: 'Will it negotiate the price?', a: 'No. Prices and agreements stay with your team.' },
      { q: 'How much does it cost for a real estate team?', a: PRICE_ANSWER },
    ],
  },
  {
    path: '/voice-ai-for-service-businesses',
    name: 'Service businesses',
    title: 'AI Voice Agent for Service Bookings | Nischitham Voice',
    description:
      'For repair, cleaning, salon and other service businesses. Nischitham Voice takes bookings in five languages and records the job. ₹5 per minute.',
    heading: 'Voice AI for service businesses',
    intro:
      'For repair, cleaning, salon and other businesses that run on bookings. Nischitham Voice speaks with your customers, books the job during the conversation, and adds the details to your CRM or spreadsheet.',
    conversation: [
      { who: 'customer', text: 'I need my AC serviced this week.' },
      { who: 'agent', text: 'Thursday at 2 is open. Shall I book it?' },
      { who: 'customer', text: 'Yes, Thursday is fine.' },
      { who: 'agent', text: 'Which area should we come to?' },
      { who: 'customer', text: 'Adyar. The name is Farida.' },
      { who: 'agent', text: 'Thank you, Farida. Your AC service is booked for Thursday at 2.' },
    ],
    recorded: [
      ['Customer', 'Farida'],
      ['Job', 'AC service'],
      ['Area', 'Adyar'],
      ['Time', 'Thursday, 2:00'],
    ],
    helps: [
      { title: 'Booking does not stop the work', body: 'Nobody has to put down their tools to find a free slot and write down an address.' },
      { title: 'The job arrives with its details', body: 'What is needed, where and when are recorded together, ready for whoever does the work.' },
      { title: 'Customers use their own language', body: 'They can speak in English, Hindi, Tamil, Malayalam or Telugu.' },
    ],
    setup: ['The services you offer', 'The areas you cover', 'Your working hours and how many jobs you take', 'The CRM or spreadsheet you keep jobs in'],
    person: {
      title: 'What stays with your team',
      body: 'Nischitham books the job. Quotes that need someone to look first, and problems that need judgement, stay with you.',
    },
    faqs: [
      { q: 'What kinds of business is it for?', a: 'Any service business that takes bookings, such as AC repair, cleaning or a salon.' },
      { q: 'Do I need a CRM?', a: 'No. It can update a spreadsheet instead.' },
      { q: 'Is it built separately for each business?', a: 'No. Every customer uses the same platform, set up with their own business details.' },
      { q: 'How much does it cost for a service business?', a: PRICE_ANSWER },
    ],
  },
];

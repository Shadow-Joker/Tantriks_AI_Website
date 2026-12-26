import { usePageMetadata } from '../hooks/usePageMetadata';
import { legalUpdatedText } from '../lib/site';
import { LegalPageLayout, type LegalSection } from '../components/legal/LegalPageLayout';
import { Link } from '../router/Link';

export function TermsConditionsPage() {
  usePageMetadata(
    'Terms & Conditions',
    "These Terms & Conditions govern your use of Nischitham Voice and this website, both provided by Tantriks AI Solutions Private Limited."
  );

  const sections: LegalSection[] = [
    {
      id: 'acceptance-of-terms',
      title: 'Acceptance of Terms',
      content: (
        <>
          <p>
            By using this website or Nischitham Voice, you agree to these Terms &amp; Conditions and to the laws that apply. If you do not agree with them, please do not use the website or the service.
          </p>
        </>
      ),
    },
    {
      id: 'about-tantriks-ai',
      title: 'About Us and the Service',
      content: (
        <>
          <p>
            Tantriks AI Solutions Private Limited, based in Chennai, provides Nischitham Voice. It is a voice AI platform that speaks with a business&rsquo;s customers, books appointments and updates the business&rsquo;s CRM or spreadsheet.
          </p>
          <p>
            Every customer uses the same platform, set up with their own business details. In these Terms, &ldquo;you&rdquo; means the business or person using the website or the service, and &ldquo;callers&rdquo; means the people who speak with Nischitham on your behalf.
          </p>
        </>
      ),
    },
    {
      id: 'use-of-our-services',
      title: 'Using the Service',
      content: (
        <>
          <p>
            You may use Nischitham Voice only for lawful purposes. You must not:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>use it to mislead, harass or defraud anyone;</li>
            <li>try to disrupt it, break into it, copy it or reverse engineer it;</li>
            <li>resell it or let others use it without our written agreement.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'accounts-and-responsibilities',
      title: 'Your Responsibilities',
      content: (
        <>
          <p>
            You are responsible for:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>keeping your login details private, and telling us quickly if you think someone else has used them;</li>
            <li>giving us correct business details, such as your opening hours and services;</li>
            <li>telling callers that they are speaking with an AI, and getting any consent the law requires before their details are used or a conversation is recorded;</li>
            <li>having the right to connect the CRM, spreadsheet or other tools you ask us to connect.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'ai-generated-content',
      title: 'AI Responses',
      content: (
        <>
          <p>
            Nischitham Voice uses artificial intelligence to understand speech and reply, so it can sometimes mishear, misunderstand or give a wrong answer. Please check bookings and records that matter to your business.
          </p>
          <p>
            It does not give medical, legal or financial advice, and it must not be relied on in an emergency.
          </p>
        </>
      ),
    },
    {
      id: 'payments-and-subscriptions',
      title: 'Price and Payment',
      content: (
        <>
          <p>
            Nischitham Voice is charged per minute of use. The current price is shown on our <Link href="/" className="text-[var(--accent)] underline underline-offset-4 font-semibold">home page</Link>, and you pay for the time Nischitham spends in conversation. Any taxes that apply are shown on your invoice.
          </p>
          <p>
            If we change the price, we will tell you before the new price applies to you.
          </p>
        </>
      ),
    },
    {
      id: 'refunds-and-cancellations',
      title: 'Cancellations and Refunds',
      content: (
        <>
          <p>
            Our <Link href="/refund-cancellation" className="text-[var(--accent)] underline underline-offset-4 font-semibold">Refund &amp; Cancellation Policy</Link> explains how to stop using the service and when we give money back.
          </p>
        </>
      ),
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      content: (
        <>
          <p>
            Nischitham Voice, its software, our brand and the content of this website belong to Tantriks AI Solutions Private Limited. You may use the service while your account is active, but that does not transfer ownership to you.
          </p>
          <p>
            Your business details, your customer records and the bookings made for you remain yours.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-services',
      title: "Other Companies' Services",
      content: (
        <>
          <p>
            Nischitham Voice runs on Google Cloud and connects to tools you choose, such as your CRM or spreadsheet. Those tools have their own terms and charges. We are not responsible for their outages or changes.
          </p>
        </>
      ),
    },
    {
      id: 'service-availability',
      title: 'Availability',
      content: (
        <>
          <p>
            We work to keep the service running, but we cannot promise that it will never be interrupted. It may stop for a time because of maintenance, updates, faults or problems at another provider.
          </p>
        </>
      ),
    },
    {
      id: 'limitation-of-liability',
      title: 'Limitation of Liability',
      content: (
        <>
          <p>
            To the extent the law allows, Tantriks AI Solutions Private Limited is not liable for indirect or consequential losses, including lost profits, lost data or lost business, that come from using the service or being unable to use it.
          </p>
        </>
      ),
    },
    {
      id: 'indemnification',
      title: 'Claims Caused by Your Use',
      content: (
        <>
          <p>
            If someone makes a claim against us because you broke these Terms or misused the service, you agree to cover the losses and reasonable costs that result.
          </p>
        </>
      ),
    },
    {
      id: 'termination',
      title: 'Ending or Suspending the Service',
      content: (
        <>
          <p>
            You can stop using the service at any time. We may suspend or close your access if you break these Terms, do not pay for the minutes you have used, or put the service or other people at risk.
          </p>
        </>
      ),
    },
    {
      id: 'changes-to-terms',
      title: 'Changes to These Terms',
      content: (
        <>
          <p>
            We may update these Terms. The new version applies once it is posted on this page with a new &ldquo;Last Updated&rdquo; date.
          </p>
        </>
      ),
    },
    {
      id: 'governing-law',
      title: 'Governing Law',
      content: (
        <>
          <p>
            These Terms are governed by the laws of India. The courts in Chennai, Tamil Nadu, will hear any dispute.
          </p>
        </>
      ),
    },
    {
      id: 'contact',
      title: 'Contact',
      content: (
        <>
          <p>
            For questions or notices about these Terms, email us at <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">info@tantriks.co.in</a>.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Terms & Conditions"
      lastUpdated={legalUpdatedText()}
      intro="These Terms & Conditions govern your use of Nischitham Voice and this website, both provided by Tantriks AI Solutions Private Limited."
      sections={sections}
    />
  );
}

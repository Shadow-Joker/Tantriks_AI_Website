import { usePageMetadata } from '../hooks/usePageMetadata';
import { Link } from '../router/Link';
import { legalUpdatedText } from '../lib/site';
import { LegalPageLayout, type LegalSection } from '../components/legal/LegalPageLayout';

export function RefundCancellationPage() {
  usePageMetadata(
    'Refund & Cancellation Policy',
    'How to stop using Nischitham Voice, and when we give money back.'
  );

  const sections: LegalSection[] = [
    {
      id: 'how-you-are-charged',
      title: 'How You Are Charged',
      content: (
        <>
          <p>
            Nischitham Voice is charged per minute of use. You pay for the time Nischitham spends in conversation, and nothing in this policy changes that price.
          </p>
        </>
      ),
    },
    {
      id: 'cancellation',
      title: 'Cancelling',
      content: (
        <>
          <p>
            You can stop using Nischitham Voice at any time by emailing <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">info@tantriks.co.in</a>. There is no cancellation fee.
          </p>
          <p>
            We will switch the service off on the date you ask for, or within 2 working days if you do not give one. You pay for the minutes used until then.
          </p>
        </>
      ),
    },
    {
      id: 'refund-eligibility',
      title: 'When We Give a Refund',
      content: (
        <>
          <p>
            We will refund you if:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>you were charged twice, or charged the wrong amount;</li>
            <li>you were charged for minutes when a fault on our side stopped Nischitham from working properly;</li>
            <li>you paid in advance and cancelled with minutes left unused. We refund the unused part.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'non-refundable-charges',
      title: 'What We Do Not Refund',
      content: (
        <>
          <p>
            We do not refund:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>minutes that were used and worked normally, even if the caller did not book;</li>
            <li>mistakes caused by wrong or out-of-date business details given to us;</li>
            <li>charges from other companies, such as your CRM or phone provider.</li>
          </ul>
          <p>
            This does not limit any refund you are entitled to by law.
          </p>
        </>
      ),
    },
    {
      id: 'refund-requests',
      title: 'How to Ask',
      content: (
        <>
          <p>
            Email <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">info@tantriks.co.in</a> within 30 days of the charge or, for unused minutes, within 30 days of cancelling. Include your business name, your invoice number, and what went wrong.
          </p>
        </>
      ),
    },
    {
      id: 'processing-times',
      title: 'How Long It Takes',
      content: (
        <>
          <p>
            We will reply with a decision within 7 working days. If we approve the refund, we will send it to your original payment method within 10 working days. Your bank may take longer to show it.
          </p>
        </>
      ),
    },
    {
      id: 'service-termination',
      title: 'If We Close Your Account',
      content: (
        <>
          <p>
            If we close your account because you broke our <Link href="/terms-and-conditions" className="text-[var(--accent)] underline underline-offset-4 font-semibold">Terms &amp; Conditions</Link>, you still pay for the minutes already used. We refund any unused minutes you paid for in advance, less anything you owe us.
          </p>
        </>
      ),
    },
    {
      id: 'changes-to-policy',
      title: 'Changes to This Policy',
      content: (
        <>
          <p>
            We may update this policy. The new version is posted here with a new &ldquo;Last Updated&rdquo; date, and applies to charges made after that date.
          </p>
        </>
      ),
    },
    {
      id: 'contact-us',
      title: 'Contact Us',
      content: (
        <>
          <p>
            For any question about cancelling, invoices or refunds, email us at <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">info@tantriks.co.in</a>.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Refund & Cancellation Policy"
      lastUpdated={legalUpdatedText()}
      intro="How to stop using Nischitham Voice, and when we give money back."
      sections={sections}
    />
  );
}

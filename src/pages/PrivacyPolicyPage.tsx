import { usePageMetadata } from '../hooks/usePageMetadata';
import { legalUpdatedText, PRIVACY_UPDATED } from '../lib/site';
import { LegalPageLayout, type LegalSection } from '../components/legal/LegalPageLayout';
import { Link } from '../router/Link';

export function PrivacyPolicyPage() {
  usePageMetadata(
    'Privacy Policy',
    'What information Tantriks AI Solutions Private Limited collects through Nischitham Voice and this website, and how we use it.'
  );

  const sections: LegalSection[] = [
    {
      id: 'who-this-covers',
      title: 'Who This Policy Covers',
      content: (
        <>
          <p>
            This policy covers visitors to this website, businesses that use or ask about Nischitham Voice, and people who speak with Nischitham on behalf of one of those businesses.
          </p>
          <p>
            When you speak with Nischitham for a business, that business decides why your details are collected and how they are used. We handle them for that business so the service can work.
          </p>
        </>
      ),
    },
    {
      id: 'information-we-collect',
      title: 'Information We Collect',
      content: (
        <>
          <p>
            From businesses and people who contact us: your name, email address, phone number, company name, the kind of business you run, and what you write to us.
          </p>
          <p>
            From conversations with Nischitham: what is said, and the details needed to complete the request, such as a name, a phone number and the appointment asked for.
          </p>
          <p>
            From use of the service: the minutes used, for billing.
          </p>
          <p>
            From this website: limited technical information such as browser type, device type and the pages visited. We also count actions such as pressing the phone link or sending the contact form. If a search finds nothing, we may keep the words searched for. These counts do not include your name, contact details or message.
          </p>
          <p>
            When you send the contact form, we use your internet (IP) address for a short time to limit spam.
          </p>
        </>
      ),
    },
    {
      id: 'how-we-use-information',
      title: 'How We Use Information',
      content: (
        <>
          <p>
            We use this information to:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>hold the conversation, book the appointment and update the business&rsquo;s CRM or spreadsheet;</li>
            <li>set up and support Nischitham Voice, and charge for the minutes used;</li>
            <li>reply to your questions and send notices about the service;</li>
            <li>keep the service and this website secure and working properly.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'information-sharing',
      title: 'Who We Share It With',
      content: (
        <>
          <p>
            We do not sell or rent personal information. We share it only:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>with the business you spoke with, including through the CRM or spreadsheet it has connected;</li>
            <li>with companies that help us run the service and this website. Nischitham Voice runs on Google Cloud and uses Google&rsquo;s speech and language models. Vercel hosts this website and counts visits, and FormSubmit delivers contact form messages;</li>
            <li>when the law, a court or a government authority requires it;</li>
            <li>when needed to protect the rights or safety of our customers, the public or us.</li>
          </ul>
          <p>
            Some of these companies may store or handle information outside India.
          </p>
        </>
      ),
    },
    {
      id: 'data-security',
      title: 'Security',
      content: (
        <>
          <p>
            We take reasonable steps to protect information from loss, misuse and unauthorised access. No system is completely secure, so we cannot promise that a problem will never happen.
          </p>
        </>
      ),
    },
    {
      id: 'data-retention',
      title: 'How Long We Keep It',
      content: (
        <>
          <p>
            We keep information only for as long as we need it for the purposes in this policy, or for as long as the law requires. A business that uses Nischitham Voice may keep its own records for longer in its own CRM or spreadsheet.
          </p>
        </>
      ),
    },
    {
      id: 'cookies-similar-technologies',
      title: 'Cookies and Similar Technologies',
      content: (
        <>
          <p>
            This website does not set cookies. It saves a few settings in your browser, such as your choice of light or dark theme. We count visits with Vercel Web Analytics, which does not use cookies either. You can turn this counting off on the <Link href="/cookie-preferences" className="text-[var(--accent)] underline underline-offset-4 font-semibold">Cookie Preferences</Link> page.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-services',
      title: 'Other Websites and Tools',
      content: (
        <>
          <p>
            This website and Nischitham Voice may link to or connect with tools run by other companies. Their own privacy policies apply to what they do with your information.
          </p>
        </>
      ),
    },
    {
      id: 'your-privacy-rights',
      title: 'Your Rights',
      content: (
        <>
          <p>
            You can ask to see, correct or delete your personal information, or withdraw consent you have given. Email us at <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">info@tantriks.co.in</a>.
          </p>
          <p>
            If you spoke with Nischitham on behalf of a business, you can also ask that business directly. If you ask us, we may need to pass your request to them.
          </p>
        </>
      ),
    },
    {
      id: 'childrens-privacy',
      title: "Children's Privacy",
      content: (
        <>
          <p>
            This website and Nischitham Voice are meant for businesses and for people aged 18 and over. If you believe a child has given us personal information, please tell us and we will delete it.
          </p>
        </>
      ),
    },
    {
      id: 'changes-to-policy',
      title: 'Changes to This Privacy Policy',
      content: (
        <>
          <p>
            We may update this policy. The new version is posted on this page with a new &ldquo;Last Updated&rdquo; date.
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
            For any question about this policy or your information, email us at <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">info@tantriks.co.in</a>.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated={legalUpdatedText(PRIVACY_UPDATED)}
      intro="What information Tantriks AI Solutions Private Limited collects through Nischitham Voice and this website, and how we use it."
      sections={sections}
    />
  );
}

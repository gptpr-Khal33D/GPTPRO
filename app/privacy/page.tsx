import Link from 'next/link';

export const metadata = { title: 'Privacy Policy' };

const sections = [
  {
    title: '1. Information we collect',
    body: 'When you submit an inquiry or application, we collect the information you provide: your name, email address, phone number, program interest, preferred language and message. When you create a student account, we collect your email address and name.',
  },
  {
    title: '2. How we use your information',
    body: 'We use your information solely to respond to inquiries, process applications, administer enrollments and communicate with you about programs you have expressed interest in. We do not sell your personal information.',
  },
  {
    title: '3. Data storage and security',
    body: 'Your data is stored in a secured database with access restricted by row-level security policies. Administrative access is limited to authorized academy staff and is logged.',
  },
  {
    title: '4. Your rights',
    body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting us. We will respond within a reasonable period.',
  },
  {
    title: '5. Cookies and analytics',
    body: 'This site uses essential cookies for language preference and session management. We do not use advertising trackers.',
  },
  {
    title: '6. Changes to this policy',
    body: 'We may update this policy from time to time. The current version will always be published on this page.',
  },
];

export default function PrivacyPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="eyebrow text-gold">Legal</p>
        <h1 className="mt-3 font-display text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Placeholder policy — review with legal counsel before publication.
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-medium">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          Questions? <Link href="/contact" className="text-gold hover:underline">Contact us</Link>.
        </p>
      </div>
    </div>
  );
}

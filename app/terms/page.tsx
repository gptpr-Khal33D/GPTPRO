import Link from 'next/link';

export const metadata = { title: 'Terms & Conditions' };

const sections = [
  {
    title: '1. About these terms',
    body: 'These terms govern your use of the GPT Academy website and any application you submit to the academy. By using this site, you accept these terms.',
  },
  {
    title: '2. Applications and enrollment',
    body: 'Submitting an application or inquiry does not create an enrollment. A seat is confirmed only after the admissions process is completed and the academy accepts your application. The academy may decline applications at its discretion.',
  },
  {
    title: '3. Training programs',
    body: 'Program details — including duration, format, curriculum and schedule — are published for information and may be adjusted before your cohort begins. Enrolled students are notified in advance of any material change.',
  },
  {
    title: '4. No professional-licensing claim',
    body: 'Completion of a GPT Academy program acknowledges training received. The academy does not claim that its programs confer government licensure or external accreditation unless such status is explicitly documented on this site.',
  },
  {
    title: '5. Student conduct',
    body: 'Students are expected to follow safety protocols, respect instructors and peers, and use training equipment responsibly. The academy may dismiss a student for serious misconduct.',
  },
  {
    title: '6. Intellectual property',
    body: 'All course materials remain the property of GPT Academy and are provided for your personal learning use only. Redistribution or resale is prohibited.',
  },
  {
    title: '7. Liability',
    body: 'Nothing in these terms limits liability where it cannot lawfully be limited. Otherwise, the academy is not liable for indirect losses arising from the use of this website.',
  },
  {
    title: '8. Governing terms',
    body: 'Placeholder — the governing jurisdiction and legal entity details will be specified once verified institutional registration information is provided.',
  },
];

export default function TermsPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="eyebrow text-gold">Legal</p>
        <h1 className="mt-3 font-display text-4xl">Terms &amp; Conditions</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Placeholder terms — review with legal counsel before publication.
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

'use client';

import { SectionHeading } from '@/components/brand/section-heading';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Reveal } from '@/components/reveal';

const faqs = [
  {
    q: 'How do I enroll in a program?',
    a: 'Submit an application through our Admissions page. Our team will contact you for a short admissions conversation, after which you can confirm your seat. Submitting an application is not a confirmed enrollment.',
  },
  {
    q: 'In which languages are programs delivered?',
    a: 'Instruction and materials are available in English and Arabic. Each program page lists its supported languages.',
  },
  {
    q: 'What formats do programs use?',
    a: 'Depending on the program: in person at our training facilities, online, or a hybrid of both. Each program page shows its delivery format and duration.',
  },
  {
    q: 'Do you offer corporate training?',
    a: 'Yes. We design private programs for organizations and deliver them on site, at our facilities or remotely. Visit the Corporate Training page to request a proposal.',
  },
  {
    q: 'Are the programs accredited?',
    a: 'We do not claim government recognition or accreditation without verified documentation. If and when formal accreditation is obtained, it will be published on this site with its issuing body.',
  },
  {
    q: 'What are the typical requirements?',
    a: 'Most programs require a minimum age of 18 and, for hands-on disciplines, physical fitness for practical work. Each program page lists its specific requirements.',
  },
  {
    q: 'How will I know if my application was accepted?',
    a: 'Our admissions team reviews every application and contacts you directly by email or phone to schedule the admissions conversation.',
  },
];

export default function FaqPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Everything prospective students most often ask about admissions, formats and programs."
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-start text-base font-medium hover:text-gold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </div>
  );
}

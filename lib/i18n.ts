export type Locale = 'en' | 'ar';
export const locales: Locale[] = ['en', 'ar'];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
  return typeof value === 'string' && (locales as string[]).includes(value);
}

export function dirFor(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

const dictionaries: Record<Locale, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.programs': 'Training Programs',
    'nav.areas': 'Training Areas',
    'nav.corporate': 'Corporate Training',
    'nav.admissions': 'Admissions',
    'nav.contact': 'Contact',
    'nav.faq': 'FAQ',
    'nav.apply': 'Apply Now',
    'nav.menu': 'Menu',
    'nav.studentPortal': 'Student Portal',

    'home.hero.eyebrow': 'Global Professional Training Academy',
    'home.hero.title1': 'Master skills that move',
    'home.hero.title2': 'your career forward.',
    'home.hero.subtitle':
      'Professional training in therapeutic arts, wellness practices, business skills and digital commerce — taught with structure, care and international standards.',
    'home.hero.ctaPrimary': 'Explore Programs',
    'home.hero.ctaSecondary': 'Speak to Admissions',

    'home.positioning.eyebrow': 'Our Position',
    'home.positioning.title': 'A serious place to learn professional skills',
    'home.positioning.body':
      'GPT Academy exists to raise the standard of vocational training. Every program is built around clearly defined outcomes, structured curricula and supervised practice — so that what you learn here is what you can do in the field.',

    'home.featured.eyebrow': 'Featured Programs',
    'home.featured.title': 'Programs currently open for enrollment',
    'home.featured.viewAll': 'View all programs',

    'home.categories.eyebrow': 'Training Areas',
    'home.categories.title': 'Six professional disciplines',
    'home.categories.subtitle':
      'Each area is led by practitioners and structured as a complete learning path.',

    'home.about.eyebrow': 'The Academy',
    'home.about.title': 'Built for people who intend to practice',
    'home.about.p1':
      'GPT Academy (Global Professional Training Academy) is an international professional education institution. We train practitioners in therapeutic and wellness disciplines, business operations and digital commerce.',
    'home.about.p2':
      'Our approach is straightforward: small cohorts, defined curricula, documented hours and assessment before completion. Learning is measured by what a graduate can reliably do.',
    'home.about.cta': 'Learn more about the Academy',

    'home.methodology.eyebrow': 'Methodology',
    'home.methodology.title': 'How we teach',
    'home.methodology.step1.title': 'Defined outcomes',
    'home.methodology.step1.body': 'Every program opens with the competencies you will be assessed on — no ambiguity about what you are learning.',
    'home.methodology.step2.title': 'Supervised practice',
    'home.methodology.step2.body': 'Skills are rehearsed under instructor observation, with structured feedback at every stage.',
    'home.methodology.step3.title': 'Documented hours',
    'home.methodology.step3.body': 'Training time is recorded against the curriculum so your qualification reflects real, auditable hours.',
    'home.methodology.step4.title': 'Assessment before completion',
    'home.methodology.step4.body': 'Progression is earned through demonstrated competence, not attendance alone.',

    'home.why.eyebrow': 'Why GPT Academy',
    'home.why.title': 'Training you can build a practice on',
    'home.why.1.title': 'Practitioner-led instruction',
    'home.why.1.body': 'Instructors who work in the fields they teach.',
    'home.why.2.title': 'Structured curricula',
    'home.why.2.body': 'Published objectives, modules and assessment criteria.',
    'home.why.3.title': 'Bilingual delivery',
    'home.why.3.body': 'Instruction and materials in English and Arabic.',
    'home.why.4.title': 'Corporate programs',
    'home.why.4.body': 'Tailored team training delivered on site or remotely.',

    'home.corporate.eyebrow': 'Corporate Training',
    'home.corporate.title': 'Train your team, on your terms',
    'home.corporate.body':
      'We design private programs for organizations — from administrative skills to wellness services for workplace teams. Delivered at our facilities or yours.',
    'home.corporate.cta': 'Request a corporate proposal',

    'home.process.eyebrow': 'Enrollment Process',
    'home.process.title': 'Four steps to your first class',
    'home.process.step1.title': 'Submit an application',
    'home.process.step1.body': 'Tell us who you are and what you want to study.',
    'home.process.step2.title': 'Admissions conversation',
    'home.process.step2.body': 'We confirm prerequisites, timing and expectations.',
    'home.process.step3.title': 'Confirm your seat',
    'home.process.step3.body': 'Accept your offer and complete enrollment.',
    'home.process.step4.title': 'Begin training',
    'home.process.step4.body': 'Join your cohort and start the curriculum.',

    'home.contact.eyebrow': 'Contact',
    'home.contact.title': 'Start a conversation with admissions',
    'home.contact.body':
      'Questions about a program, schedule or corporate training? Send us a message and our team will respond.',
    'home.contact.cta': 'Contact us',

    'footer.tagline': 'Professional education, international standards.',
    'footer.explore': 'Explore',
    'footer.legal': 'Legal',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',

    'cta.apply': 'Apply now',
    'cta.contact': 'Contact us',
    'cta.viewCourse': 'View program',
    'cta.back': 'Back',
    'common.loading': 'Loading…',
    'common.error': 'Something went wrong. Please try again.',
    'common.sampleNote': 'Sample content — replace with verified academy information.',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'عن الأكاديمية',
    'nav.programs': 'البرامج التدريبية',
    'nav.areas': 'مجالات التدريب',
    'nav.corporate': 'التدريب المؤسسي',
    'nav.admissions': 'القبول والتسجيل',
    'nav.contact': 'اتصل بنا',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.apply': 'سجّل الآن',
    'nav.menu': 'القائمة',
    'nav.studentPortal': 'بوابة الطالب',

    'home.hero.eyebrow': 'أكاديمية التدريب المهني العالمية',
    'home.hero.title1': 'طوّر مهاراتك',
    'home.hero.title2': 'للمضيّ قدمًا في مسيرتك.',
    'home.hero.subtitle':
      'تدريب مهني في الفنون العلاجية وممارسات العافية والمهارات التجارية والتجارة الرقمية — بمنهجية منظمة وعناية فائقة ومعايير عالمية.',
    'home.hero.ctaPrimary': 'استكشف البرامج',
    'home.hero.ctaSecondary': 'تواصل مع القبول',

    'home.positioning.eyebrow': 'موقعنا',
    'home.positioning.title': 'مكان جاد لتعلّم مهارات مهنية',
    'home.positioning.body':
      'توجد أكاديمية GPT لرفع مستوى التدريب المهني. كل برنامج مبني على نتائج واضحة ومناهج منظمة وتدريب تحت الإشراف — حتى يكون ما تتعلمه هنا هو ما تستطيع فعله في الميدان.',

    'home.featured.eyebrow': 'برامج مميزة',
    'home.featured.title': 'برامج متاح التسجيل فيها حاليًا',
    'home.featured.viewAll': 'عرض جميع البرامج',

    'home.categories.eyebrow': 'مجالات التدريب',
    'home.categories.title': 'ستة تخصصات مهنية',
    'home.categories.subtitle':
      'كل مجال يقوده ممارسون خبراء ويُقدَّم كمسار تعليمي متكامل.',

    'home.about.eyebrow': 'الأكاديمية',
    'home.about.title': 'صُممت لمن ينوي الممارسة الفعلية',
    'home.about.p1':
      'أكاديمية GPT (أكاديمية التدريب المهني العالمية) مؤسسة تعليم مهني دولية. نُدرّب الممارسين في التخصصات العلاجية والعافية والعمليات التجارية والتجارة الرقمية.',
    'home.about.p2':
      'منهجنا واضح: مجموعات صغيرة، ومناهج محددة، وساعات موثقة، وتقييم قبل إتمام البرنامج. قياس التعلم هو ما يستطيع الخريج فعله بثقة.',
    'home.about.cta': 'اعرف المزيد عن الأكاديمية',

    'home.methodology.eyebrow': 'المنهجية',
    'home.methodology.title': 'كيف نُعلّم',
    'home.methodology.step1.title': 'نتائج محددة',
    'home.methodology.step1.body': 'كل برنامج يبدأ بالمهارات التي ستُقيَّم عليها — دون غموض فيما تتعلمه.',
    'home.methodology.step2.title': 'تدريب بإشراف',
    'home.methodology.step2.body': 'تُتدارس المهارات تحت مراقبة المدرب مع تغذية راجعة منظمة في كل مرحلة.',
    'home.methodology.step3.title': 'ساعات موثقة',
    'home.methodology.step3.body': 'يُسجَّل وقت التدريب وفق المنهج بحيث تعكس مؤهلاتك ساعات حقيقية قابلة للتحقق.',
    'home.methodology.step4.title': 'تقييم قبل الإتمام',
    'home.methodology.step4.body': 'التقدم يُكتسب بإثبات الكفاءة، وليس بالحضور فقط.',

    'home.why.eyebrow': 'لماذا أكاديمية GPT',
    'home.why.title': 'تدريب تستطيع البناء عليه',
    'home.why.1.title': 'تدريس بممارسين معتمدين',
    'home.why.1.body': 'مدربون يعملون في المجالات التي يُدرّسونها.',
    'home.why.2.title': 'مناهج منظمة',
    'home.why.2.body': 'أهداف ووحدات ومعايير تقييم معلنة.',
    'home.why.3.title': 'تدريس بلغتين',
    'home.why.3.body': 'التعليم والمواد بالعربية والإنجليزية.',
    'home.why.4.title': 'برامج مؤسسية',
    'home.why.4.body': 'تدريب مخصص للفرق في مقرّك أو عن بُعد.',

    'home.corporate.eyebrow': 'التدريب المؤسسي',
    'home.corporate.title': 'درّب فريقك وفق شروطك',
    'home.corporate.body':
      'نصمم برامج خاصة للمؤسسات — من المهارات الإدارية إلى خدمات العافية لفرق العمل. تُقدَّم في مراكزنا أو في مقرّكم.',
    'home.corporate.cta': 'اطلب عرضًا مؤسسيًا',

    'home.process.eyebrow': 'خطوات التسجيل',
    'home.process.title': 'أربع خطوات حتى أول صف دراسي',
    'home.process.step1.title': 'أرسل طلبك',
    'home.process.step1.body': 'أخبرنا من أنت وماذا تريد أن تدرس.',
    'home.process.step2.title': 'مقابلة القبول',
    'home.process.step2.body': 'نؤكد المتطلبات والتوقيت والتوقعات.',
    'home.process.step3.title': 'أكّد مقعدك',
    'home.process.step3.body': 'اقبل العرض وأكمل التسجيل.',
    'home.process.step4.title': 'ابدأ التدريب',
    'home.process.step4.body': 'انضم إلى مجموعتك وابدأ المنهج.',

    'home.contact.eyebrow': 'تواصل',
    'home.contact.title': 'ابدأ حوارًا مع القبول',
    'home.contact.body':
      'لديك سؤال عن برنامج أو جدول أو تدريب مؤسسي؟ أرسل لنا رسالة وسيرد فريقنا.',
    'home.contact.cta': 'اتصل بنا',

    'footer.tagline': 'تعليم مهني بمعايير عالمية.',
    'footer.explore': 'استكشف',
    'footer.legal': 'قانوني',
    'footer.contact': 'تواصل',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'الشروط والأحكام',

    'cta.apply': 'سجّل الآن',
    'cta.contact': 'اتصل بنا',
    'cta.viewCourse': 'عرض البرنامج',
    'cta.back': 'رجوع',
    'common.loading': 'جارٍ التحميل…',
    'common.error': 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    'common.sampleNote': 'محتوى تجريبي — استبدله بمعلومات الأكاديمية الموثقة.',
  },
};

export function translate(locale: Locale, key: string): string {
  const dict = dictionaries[locale] ?? dictionaries[defaultLocale];
  return dict[key] ?? dictionaries[defaultLocale][key] ?? key;
}

export type Translator = (key: string) => string;

export function createTranslator(locale: Locale): Translator {
  return (key: string) => translate(locale, key);
}

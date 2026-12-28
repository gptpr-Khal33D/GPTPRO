import type { Category, Course } from '@/types';

/**
 * SAMPLE CATALOGUE CONTENT.
 * Course records below are structured placeholders reflecting the academy's
 * real six training areas. Replace titles, durations, curricula and images
 * with verified academy information before launch.
 */

export const categories: Category[] = [
  {
    id: 'medical-cupping',
    slug: 'medical-cupping',
    name: 'Medical Cupping (Hijama)',
    name_ar: 'الحجامة الطبية',
    description: 'Structured training in cupping theory, safety protocols and supervised hands-on practice.',
    description_ar: 'تدريب منظم في نظرية الحجامة وبروتوكولات السلامة والتدريب العملي تحت الإشراف.',
    cover_image: 'https://images.pexels.com/photos/8312867/pexels-photo-8312867.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'therapeutic-massage',
    slug: 'therapeutic-massage',
    name: 'Therapeutic & Sports Massage',
    name_ar: 'التدليك العلاجي والرياضي',
    description: 'Hands-on massage technique, anatomy fundamentals and client-care practice.',
    description_ar: 'تقنيات التدليك العملية وأساسيات التشريح وممارسة رعاية العملاء.',
    cover_image: 'https://images.pexels.com/photos/18120174/pexels-photo-18120174.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'natural-cosmetics',
    slug: 'natural-cosmetics',
    name: 'Natural Cosmetics',
    name_ar: 'مستحضرات التجميل الطبيعية',
    description: 'Formulation, hygiene and product development for natural skincare lines.',
    description_ar: 'التركيب والنظافة وتطوير المنتجات لخطوط العناية الطبيعية بالبشرة.',
    cover_image: 'https://images.pexels.com/photos/8100691/pexels-photo-8100691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'medical-secretary',
    slug: 'medical-secretary',
    name: 'Medical Secretary Training',
    name_ar: 'تدريب السكرتارية الطبية',
    description: 'Clinic administration, patient records, scheduling and professional communication.',
    description_ar: 'الإدارة العيادية وسجلات المرضى والجدولة والتواصل المهني.',
    cover_image: 'https://images.pexels.com/photos/3784295/pexels-photo-3784295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce',
    name: 'E-commerce',
    name_ar: 'التجارة الإلكترونية',
    description: 'Store setup, product sourcing, digital marketing and order operations.',
    description_ar: 'إنشاء المتجر وتوريد المنتجات والتسويق الرقمي وإدارة الطلبات.',
    cover_image: 'https://images.pexels.com/photos/7289719/pexels-photo-7289719.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'herbs-distillation',
    slug: 'herbs-distillation',
    name: 'Herbs & Essential Oil Distillation',
    name_ar: 'الأعشاب وتقطير الزيوت الأساسية',
    description: 'Botanical sourcing, extraction methods and safe production of essential oils.',
    description_ar: 'مصادر النباتات وطرق الاستخلاص والإنتاج الآمن للزيوت الأساسية.',
    cover_image: 'https://images.pexels.com/photos/6694177/pexels-photo-6694177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const D: Course['duration'][] = ['4 weeks', '6 weeks', '8 weeks', '10 weeks', '12 weeks'];

export const courses: Course[] = [
  {
    id: 'foundation-of-hijama',
    slug: 'foundation-of-hijama',
    title: 'Foundation of Hijama Therapy',
    title_ar: 'أساسيات العلاج بالحجامة',
    description: 'A complete introduction to cupping therapy: history, theory, safety, contraindications and supervised practical sessions.',
    description_ar: 'مقدمة شاملة للعلاج بالحجامة: التاريخ والنظرية والسلامة وموانع الاستعمال وجلسات عملية تحت الإشراف.',
    category_id: 'medical-cupping',
    cover_image: 'https://images.pexels.com/photos/8313238/pexels-photo-8313238.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    objectives: [
      'Explain the theory and history of cupping therapy',
      'Apply safety and hygiene protocols throughout treatment',
      'Identify contraindications and referral situations',
      'Perform foundational cupping techniques under supervision',
    ],
    duration: D[2],
    format: 'hybrid',
    language: 'both',
    requirements: [
      'Minimum age 18',
      'Basic background in health or wellness recommended',
      'Commitment to attend all supervised practical sessions',
    ],
    curriculum: [
      { title: 'Module 1 — History & Theory', body: 'Origins of cupping, traditional and modern perspectives.' },
      { title: 'Module 2 — Safety & Hygiene', body: 'Sterilization, PPE, workspace preparation and clinical safety.' },
      { title: 'Module 3 — Anatomy for Cupping', body: 'Relevant surface anatomy and key cupping points.' },
      { title: 'Module 4 — Practical Application', body: 'Supervised hands-on sessions with structured feedback.' },
      { title: 'Module 5 — Assessment', body: 'Written and practical assessment for program completion.' },
    ],
    status: 'open',
    featured: true,
  },
  {
    id: 'sports-massage-essentials',
    slug: 'sports-massage-essentials',
    title: 'Sports Massage Essentials',
    title_ar: 'أساسيات التدليك الرياضي',
    description: 'Practical sports massage training covering pre- and post-event techniques, working with athletes and client care.',
    description_ar: 'تدريب عملي على التدليك الرياضي يشمل تقنيات ما قبل وبعد المنافسات والعمل مع الرياضيين ورعاية العملاء.',
    category_id: 'therapeutic-massage',
    cover_image: 'https://images.pexels.com/photos/5888067/pexels-photo-5888067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    objectives: [
      'Demonstrate core sports massage techniques',
      'Adapt treatment for pre-event and recovery contexts',
      'Communicate professionally with athletes and coaches',
    ],
    duration: D[1],
    format: 'in-person',
    language: 'both',
    requirements: ['Minimum age 18', 'Physical fitness for hands-on work'],
    curriculum: [
      { title: 'Module 1 — Foundations', body: 'Muscle groups, movement and massage fundamentals.' },
      { title: 'Module 2 — Techniques', body: 'Effleurage, petrissage, compression and stretching.' },
      { title: 'Module 3 — Applied Practice', body: 'Supervised sessions with real clients.' },
      { title: 'Module 4 — Assessment', body: 'Practical demonstration and written review.' },
    ],
    status: 'open',
    featured: true,
  },
  {
    id: 'natural-skincare-formulation',
    slug: 'natural-skincare-formulation',
    title: 'Natural Skincare Formulation',
    title_ar: 'تركيب مستحضرات العناية الطبيعية',
    description: 'Learn to formulate safe, stable natural skincare products — from ingredient selection to hygiene and batch production.',
    description_ar: 'تعلّم تركيب منتجات عناية طبيعية آمنة وثابتة — من اختيار المكونات إلى النظافة والإنتاج بالدفعات.',
    category_id: 'natural-cosmetics',
    cover_image: 'https://images.pexels.com/photos/8709568/pexels-photo-8709568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    objectives: [
      'Select ingredients by function and stability',
      'Apply cosmetic hygiene and preservation principles',
      'Produce sample batches with documentation',
    ],
    duration: D[1],
    format: 'in-person',
    language: 'both',
    requirements: ['Minimum age 18', 'Interest in cosmetic science'],
    curriculum: [
      { title: 'Module 1 — Ingredients', body: 'Oils, butters, actives and preservatives.' },
      { title: 'Module 2 — Hygiene & Safety', body: 'Sanitation, contamination control and labelling.' },
      { title: 'Module 3 — Formulation Lab', body: 'Guided formulation of creams, balms and serums.' },
      { title: 'Module 4 — Product Development', body: 'Testing, iteration and batch documentation.' },
    ],
    status: 'open',
    featured: true,
  },
  {
    id: 'medical-office-administration',
    slug: 'medical-office-administration',
    title: 'Medical Office Administration',
    title_ar: 'الإدارة الطبية للمكاتب',
    description: 'Train for the front line of clinics: scheduling, patient records, insurance basics and professional communication.',
    description_ar: 'تدرّب على العمل في واجهة العيادات: الجدولة وسجلات المرضى وأساسيات التأمين والتواصل المهني.',
    category_id: 'medical-secretary',
    cover_image: 'https://images.pexels.com/photos/1181661/pexels-photo-1181661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    objectives: [
      'Manage scheduling and patient flow in a clinic setting',
      'Maintain accurate, confidential patient records',
      'Communicate with patients and practitioners professionally',
    ],
    duration: D[0],
    format: 'online',
    language: 'both',
    requirements: ['High school completion', 'Basic computer literacy'],
    curriculum: [
      { title: 'Module 1 — Clinic Operations', body: 'Roles, workflows and daily routines.' },
      { title: 'Module 2 — Records & Confidentiality', body: 'Documentation standards and privacy.' },
      { title: 'Module 3 — Scheduling & Billing', body: 'Appointments, reminders and payment basics.' },
      { title: 'Module 4 — Communication', body: 'Front-desk etiquette and difficult conversations.' },
    ],
    status: 'open',
    featured: false,
  },
  {
    id: 'ecommerce-store-launch',
    slug: 'ecommerce-store-launch',
    title: 'E-commerce Store Launch',
    title_ar: 'إطلاق متجر إلكتروني',
    description: 'From idea to first sale: choosing a niche, building your store, sourcing products and running your first marketing campaigns.',
    description_ar: 'من الفكرة إلى أول عملية بيع: اختيار المجال وبناء المتجر وتوريد المنتجات وإطلاق أولى حملاتك التسويقية.',
    category_id: 'ecommerce',
    cover_image: 'https://images.pexels.com/photos/4440794/pexels-photo-4440794.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    objectives: [
      'Plan and validate a product niche',
      'Build and configure an online storefront',
      'Launch and evaluate a first marketing campaign',
    ],
    duration: D[0],
    format: 'online',
    language: 'both',
    requirements: ['Basic computer literacy', 'Commitment to complete a live store build'],
    curriculum: [
      { title: 'Module 1 — Niche & Products', body: 'Market research and product sourcing.' },
      { title: 'Module 2 — Storefront Setup', body: 'Platform setup, payments and shipping.' },
      { title: 'Module 3 — Marketing', body: 'Content, ads and first-campaign analytics.' },
      { title: 'Module 4 — Operations', body: 'Orders, fulfilment and customer service.' },
    ],
    status: 'open',
    featured: false,
  },
  {
    id: 'essential-oil-distillation',
    slug: 'essential-oil-distillation',
    title: 'Essential Oil Distillation',
    title_ar: 'تقطير الزيوت الأساسية',
    description: 'Hands-on training in botanical distillation: plant selection, extraction equipment, safety and small-batch production.',
    description_ar: 'تدريب عملي على تقطير النباتات: اختيار النباتات ومعدات الاستخلاص والسلامة والإنتاج بكميات صغيرة.',
    category_id: 'herbs-distillation',
    cover_image: 'https://images.pexels.com/photos/6694212/pexels-photo-6694212.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    objectives: [
      'Select and prepare botanical material for distillation',
      'Operate distillation equipment safely',
      'Produce and document small-batch essential oils',
    ],
    duration: D[3],
    format: 'hybrid',
    language: 'both',
    requirements: ['Minimum age 18', 'Comfort with hands-on equipment work'],
    curriculum: [
      { title: 'Module 1 — Botanicals', body: 'Plant families, harvesting and preparation.' },
      { title: 'Module 2 — Distillation Science', body: 'Steam and water distillation principles.' },
      { title: 'Module 3 — Equipment Lab', body: 'Guided operation of distillation units.' },
      { title: 'Module 4 — Production & Safety', body: 'Batch production, storage and documentation.' },
    ],
    status: 'waitlist',
    featured: false,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getCoursesByCategory(categoryId: string): Course[] {
  return courses.filter((c) => c.category_id === categoryId);
}

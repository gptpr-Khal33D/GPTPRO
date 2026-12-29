'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  GraduationCap,
  Quote,
  ShoppingCart,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useLocale } from '@/components/locale-provider';
import { Button } from '@/components/ui/button';
import type { ProgramRecord, SiteSettings } from '@/types';

const HERO_IMAGE =
  'https://images.pexels.com/photos/31172528/pexels-photo-31172528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function formatPrice(price: number | null, isAr: boolean) {
  if (price == null) return isAr ? 'حسب الطلب' : 'On request';
  return isAr ? `${price} د.م.` : `${price} DH`;
}

function StoreCourseCard({
  program,
  isAr,
  index,
}: {
  program: ProgramRecord;
  isAr: boolean;
  index: number;
}) {
  const title = (isAr && program.title_ar) || program.title_en;
  const description = (isAr && program.description_ar) || program.description_en;
  const cover = program.cover_image || HERO_IMAGE;
  const views = 118 + index * 47;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/70 hover:shadow-[0_18px_50px_-20px_rgba(249,25,34,0.55)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <img
          src={cover}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-md bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
          {isAr ? 'جديد' : 'NOUVEAU'}
        </span>
        <span className="absolute right-0 top-0 bg-primary px-3 py-1 text-[10px] font-extrabold text-primary-foreground [clip-path:polygon(0_0,100%_0,100%_100%,20%_100%)]">
          2027
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> 4.8
          </span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1">
            <Eye className="h-3 w-3" /> {views}
          </span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {program.duration || '—'}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-center text-sm font-bold leading-snug text-foreground">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-center text-[11px] leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
              GPT
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-foreground">GPT Academy</p>
              <p className="truncate text-[10px] text-muted-foreground">
                {isAr ? 'مدرب معتمد' : 'Certified instructor'}
              </p>
            </div>
          </div>
          <span className="shrink-0 text-sm font-extrabold text-primary">
            {formatPrice(program.price_mad, isAr)}
          </span>
        </div>

        <Button
          asChild
          className="mt-3 h-9 w-full rounded-lg bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90"
        >
          <Link href={`/programs/${program.slug}`} className="flex items-center justify-center gap-2">
            <ShoppingCart className="h-3.5 w-3.5" />
            {isAr ? 'ابدأ رحلتك الآن' : 'Commencer maintenant'}
          </Link>
        </Button>
      </div>
    </article>
  );
}

export default function HomePage({
  programs,
  settings,
}: {
  programs: ProgramRecord[];
  settings: SiteSettings | null;
}) {
  const { locale } = useLocale();
  const isAr = locale === 'ar';

  const featured = programs.filter((p) => p.featured);
  const heroProgram = featured[0] ?? programs[0] ?? null;
  const heroCover = heroProgram?.cover_image || HERO_IMAGE;
  const heroHref = heroProgram ? `/programs/${heroProgram.slug}` : '/programs';

  const heroTitle =
    (isAr && settings?.hero_title_ar) ||
    settings?.hero_title_en ||
    (isAr ? 'أتقن المهارات التي تحرك العالم' : 'Master the skills that move the world');

  const heroSubtitle =
    (isAr && settings?.hero_subtitle_ar) ||
    settings?.hero_subtitle_en ||
    (isAr
      ? 'من إعداد مواردك المهنية إلى الحملات التي تبيع وتنمو — كل الأدوات التي تحتاجها في مكان واحد.'
      : 'From building your professional resources to campaigns that sell and scale — every tool you need in one place.');

  const recent = programs.slice(0, 5);
  const mostWatched = [...programs].reverse().slice(0, 5);

  const stats = [
    {
      value: '12,500+',
      label: isAr ? 'متعلم بدأ مساره معنا' : 'Learners started their journey with us',
      icon: Users,
    },
    {
      value: '23+',
      label: isAr ? 'سنوات خبرة في التعليم الرقمي' : 'Years of experience in digital education',
      icon: Clock,
    },
    {
      value: '3,200+',
      label: isAr ? 'شهادة صادرة' : 'Certificates issued',
      icon: CheckCircle2,
    },
    {
      value: '1,800+',
      label: isAr ? 'انتقال مهني ناجح' : 'Successful career transitions',
      icon: Award,
    },
    {
      value: '45+',
      label: isAr ? 'مسارات تعلم متنوعة' : 'Diverse learning paths',
      icon: BookOpen,
    },
  ];
  const heroStat = stats[0];
  const gridStats = stats.slice(1);

  const ebooks = isAr
    ? [
        {
          title: 'القيادة الآلية لإعلانات Meta',
          sub: 'AD AUTOPILOT',
          cardTitle: 'القيادة الآلية لإعلانات Meta',
          tone: 'from-emerald-800 via-slate-900 to-black',
        },
        {
          title: 'مقدمة شاملة في الذكاء الاصطناعي',
          sub: 'AI: A COMPLETE GUIDE',
          cardTitle: 'مقدمة شاملة في الذكاء الاصطناعي',
          tone: 'from-fuchsia-900 via-purple-950 to-black',
        },
        {
          title: 'تعلم كيف تتعلم',
          sub: 'LEARN HOW TO LEARN',
          cardTitle: 'تعلم كيف تتعلم',
          tone: 'from-sky-900 via-slate-900 to-black',
        },
        {
          title: 'البيع على Amazon',
          sub: 'AMAZON FBA SELLING',
          cardTitle: 'البيع على Amazon بنظام FBA',
          tone: 'from-amber-900 via-stone-900 to-black',
        },
        {
          title: 'الهندسة العكسية',
          sub: 'REVERSE ENGINEER',
          cardTitle: 'الهندسة العكسية للبرامج والتطبيقات',
          tone: 'from-rose-900 via-red-950 to-black',
        },
      ]
    : [
        {
          title: 'Meta Ads Autopilot',
          sub: 'AD AUTOPILOT',
          cardTitle: 'The automated management of Meta ads',
          tone: 'from-emerald-800 via-slate-900 to-black',
        },
        {
          title: 'AI: A Complete Guide',
          sub: 'AI: A COMPLETE GUIDE',
          cardTitle: 'A complete introduction to Artificial Intelligence',
          tone: 'from-fuchsia-900 via-purple-950 to-black',
        },
        {
          title: 'Learn How to Learn',
          sub: 'LEARN HOW TO LEARN',
          cardTitle: 'Learn how to learn',
          tone: 'from-sky-900 via-slate-900 to-black',
        },
        {
          title: 'Amazon FBA Selling',
          sub: 'AMAZON FBA SELLING',
          cardTitle: 'Sell on Amazon with the FBA system from zero',
          tone: 'from-amber-900 via-stone-900 to-black',
        },
        {
          title: 'Reverse Engineer',
          sub: 'REVERSE ENGINEER',
          cardTitle: 'Reverse engineering of software and applications',
          tone: 'from-rose-900 via-red-950 to-black',
        },
      ];

  const testimonials = isAr
    ? [
        {
          quote:
            'بصراحة، لم أكن أتخيل وجود منصة عربية بهذا المستوى. الدورات تجمع بين الجانب التقني والإبداعي، وأستطيع مناقشة أفكاري الأولى قبل تقديمها للعميل.',
          name: 'م. مراد عاطف',
          role: 'مصمم داخلي — Black TINT Co.',
        },
        {
          quote:
            'كنت بحاجة لتعلم تقنيات جديدة بسرعة لمشاريعي الحرة. الدورات هنا مكثفة بدون حشو، أنهيت ما أحتاجه في أيام بدل أسابيع.',
          name: 'يوسف شرف',
          role: 'مطور ذكاء اصطناعي مستقل',
        },
        {
          quote:
            'بدأت رحلتي في البرمجة مع GPT Academy وأنا طالب جامعي. المنصة لديها كل ما أحتاجه من البداية إلى الاحتراف.',
          name: 'عبد الله النجدي',
          role: 'مطور برمجيات مبتدئ',
        },
      ]
    : [
        {
          quote:
            "Honestly, I didn't imagine a platform of this caliber existed. The courses combine technical and creative aspects, and I can discuss my first ideas before presenting them to the client.",
          name: 'Ing. Mourad Atef',
          role: 'Interior Designer — Black TINT Co.',
        },
        {
          quote:
            'I needed to learn new technologies quickly for freelance projects. The courses here are dense without fluff, so I finished what I needed in days instead of weeks.',
          name: 'Youssef Sharaf',
          role: 'Freelance AI Developer',
        },
        {
          quote:
            'I started my programming journey with GPT Academy while still at university. The platform has everything I need from beginner to professional.',
          name: 'Abdullah Al-Najdi',
          role: 'Junior Software Developer',
        },
      ];

  return (
    <div className="bg-background text-foreground">
      {/* Promo bar (will move to global layout in the next batch) */}
      <div className="border-b border-white/10 bg-[#111]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 py-2 text-center text-[11px] text-white/80 sm:text-xs">
          <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-bold text-black">
            {isAr ? 'عرض العام الجديد' : 'NEW YEAR OFFER'}
          </span>
          <span>
            {isAr
              ? 'خصم 75% على جميع الدورات والدبلومات لفترة محدودة'
              : '75% off all courses & diplomas for a limited time'}
          </span>
          <Link
            href="/programs"
            className="rounded-md border border-white/20 px-2 py-0.5 font-semibold text-white hover:border-primary hover:text-primary"
          >
            NEW-YEAR
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-background text-white">
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span className="inline-block h-px w-8 bg-primary" />
              {isAr ? 'طريقك إلى الاحتراف يبدأ هنا' : 'Votre chemin vers la maîtrise commence ici'}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-white">
                {isAr ? 'دبلوم' : 'Diplôme'}
              </span>
              <span className="text-xs text-white/50">
                {isAr ? 'أضيف قبل 3 أيام' : 'Ajouté il y a 3 jours'}
              </span>
            </div>

            <h1
              className={`mt-5 whitespace-pre-line text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${
                isAr ? 'font-arabic' : 'font-display'
              }`}
            >
              {heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              {heroSubtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-white/55">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                {heroProgram?.duration || '41h 58m'}
              </span>
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" />
                {isAr ? '7 مسارات' : '7 courses'}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-xl bg-primary font-bold text-primary-foreground hover:bg-primary/90">
                <Link href={heroHref}>
                  {isAr ? 'عرض الدبلوم' : 'Voir le diplôme'}
                  <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl border-white/20 bg-transparent text-white hover:border-primary hover:bg-transparent hover:text-primary"
              >
                <Link href="/programs">{isAr ? 'عرض جميع الدبلومات' : 'Voir tous les diplômes'}</Link>
              </Button>
            </div>
          </div>

          {/* Hero visual card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl">
            <img
              src={heroCover}
              alt={heroProgram?.title_en || 'GPT Academy'}
              className="h-[360px] w-full object-cover opacity-80 sm:h-[440px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
            <span className="absolute right-0 top-0 bg-primary px-6 py-2 text-sm font-extrabold text-white [clip-path:polygon(0_0,100%_0,100%_100%,20%_100%)]">
              2027
            </span>
            <div className="absolute bottom-7 left-7 right-7">
              <p className="text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">
                GPT ACADEMY
              </p>
              <p className="mt-1 text-5xl font-black leading-none text-primary sm:text-6xl">2027</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-white/75">
                Professional Diploma
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-[#0A0A0A] py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1.95fr] lg:px-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Users className="h-4 w-4" />
              {isAr ? 'المتعلمون' : 'APPRENANTS'}
            </p>
            <p className="mt-4 text-6xl font-black tracking-tight text-white sm:text-7xl">
              {heroStat.value}
            </p>
            <p className="mt-3 max-w-sm text-sm text-white/55">{heroStat.label}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {gridStats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.value} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-2xl font-black text-white">{s.value}</p>
                      <p className="text-xs text-white/55">{s.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent courses */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              {isAr ? 'أحدث الدورات' : 'Cours les plus récents'}
            </h2>
            <Link
              href="/programs"
              className="hidden items-center gap-1 text-xs font-semibold text-white/65 hover:text-primary sm:flex"
            >
              {isAr ? 'عرض جميع الدورات' : 'Voir tous les cours'}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>

          {recent.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {recent.map((program, index) => (
                <StoreCourseCard key={program.id} program={program} isAr={isAr} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
              {isAr ? 'لا توجد برامج منشورة بعد.' : 'No published programs yet.'}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <Link
              href="/programs"
              className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-xs font-semibold text-white hover:border-primary hover:text-primary"
            >
              {isAr ? 'عرض جميع الدورات' : 'Voir tous les cours'}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ebooks */}
      <section className="bg-background pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              {isAr ? 'أحدث الكتب' : 'Livres les plus récents'}
            </h2>
            <Link
              href="/contact"
              className="hidden items-center gap-1 text-xs font-semibold text-white/65 hover:text-primary sm:flex"
            >
              {isAr ? 'عرض جميع الكتب' : 'Voir tous les livres'}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ebooks.map((book) => (
              <article
                key={book.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/60"
              >
                <div className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${book.tone} p-4`}>
                  <span className="self-start rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-black">
                    PDF
                  </span>
                  <div className="text-center">
                    <p className="text-sm font-black leading-tight text-white">{book.title}</p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                      {book.sub}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4 text-center">
                  <p className="line-clamp-2 text-xs font-bold text-white">{book.cardTitle}</p>
                  <p className="mt-2 text-lg font-black text-primary">49 DH</p>
                  <Button asChild className="mt-3 h-9 w-full rounded-lg bg-primary text-xs font-bold hover:bg-primary/90">
                    <Link href="/contact">{isAr ? 'ابدأ القراءة الآن' : 'Lire maintenant'}</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border bg-[#0A0A0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              {isAr ? 'آراء الطلاب' : 'Avis des étudiants'}
            </h2>
            <p className="mt-2 text-sm text-white/50">
              {isAr ? 'شهادات حقيقية من متعلمين في المنطقة العربية' : "Témoignages réels d'apprenants de la région arabe"}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="relative rounded-2xl border border-border bg-card p-6">
                <Quote className="absolute right-5 top-5 h-7 w-7 text-primary/60" />
                <p className="text-sm leading-relaxed text-white/75">{item.quote}</p>
                <div className="mt-5 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                    {item.name.slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">{item.name}</p>
                    <p className="text-[10px] text-white/50">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Most watched */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="flex items-center gap-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
              <Sparkles className="h-6 w-6 text-primary" />
              {isAr ? 'الأكثر مشاهدة هذا الأسبوع' : 'Les plus regardés cette semaine'}
            </h2>
          </div>

          {mostWatched.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {mostWatched.map((program, index) => (
                <StoreCourseCard key={program.id} program={program} isAr={isAr} index={index + 5} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
              {isAr ? 'لا توجد بيانات مشاهدة بعد.' : 'No viewing data yet.'}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
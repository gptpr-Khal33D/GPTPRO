import Link from 'next/link';

/**
 * PLACEHOLDER EMBLEM — silver orbital G, golden arrow, glowing sphere.
 * Replace this placeholder with the official GPT Academy emblem asset
 * as soon as the original file is supplied. Do not treat this as final.
 */
export function AcademyMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="GPT Academy placeholder emblem"
    >
      {/* Silver orbit ring */}
      <ellipse cx="24" cy="24" rx="20" ry="9" stroke="#C7C9CC" strokeWidth="1.4" transform="rotate(-20 24 24)" />
      {/* Glowing sphere */}
      <circle cx="24" cy="24" r="10" fill="#C6A66B" opacity="0.16" />
      <circle cx="24" cy="24" r="7" fill="url(#sphere)" />
      <circle cx="24" cy="24" r="7" fill="none" stroke="#C6A66B" strokeWidth="1" />
      {/* Golden arrow */}
      <path d="M24 15l5 8h-3.5l4 9-9-6h3.5L19 24h5v-9z" fill="#C6A66B" />
      <defs>
        <radialGradient id="sphere" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#E8D6B0" />
          <stop offset="100%" stopColor="#A8873F" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Logo({ locale = 'en' }: { locale?: string }) {
  const isArabic = locale === 'ar';
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="GPT Academy home">
      <AcademyMark />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-lg tracking-wide text-foreground ${isArabic ? 'font-arabic' : ''}`}>
          GPT ACADEMY
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {isArabic ? 'أكاديمية التدريب المهني العالمية' : 'Global Professional Training'}
        </span>
      </span>
    </Link>
  );
}

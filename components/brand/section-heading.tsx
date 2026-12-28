import { Reveal } from '@/components/reveal';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  dark?: boolean;
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p className="eyebrow text-gold">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-medium sm:text-4xl ${dark ? 'text-white' : 'text-foreground'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl leading-relaxed ${dark ? 'text-white/60' : 'text-muted-foreground'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { createClient } from '@/lib/supabase/client';
import { inquirySchema, type InquiryValues } from '@/lib/validation';
import { useLocale } from '@/components/locale-provider';
import { courses } from '@/lib/courses';

export function InquiryForm({ defaultProgram = '' }: { defaultProgram?: string }) {
  const { locale } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      interested_program: defaultProgram,
      preferred_language: locale,
      message: '',
    },
  });

  const program = watch('interested_program');
  const language = watch('preferred_language');

  const onSubmit = async (values: InquiryValues) => {
    setError(null);
    const supabase = createClient();
    const { error: insertError } = await supabase.from('leads').insert({
      full_name: values.full_name,
      email: values.email,
      phone: values.phone || null,
      interested_program: values.interested_program,
      preferred_language: values.preferred_language,
      message: values.message || null,
    });
    if (insertError) {
      setError('Your message could not be sent. Please try again.');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center border border-gold/40 bg-card p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-gold" />
        <h3 className="mt-4 font-display text-2xl">Message received</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thank you for contacting GPT Academy. Our admissions team will respond to your inquiry.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="full_name">Full name *</Label>
          <Input id="full_name" {...register('full_name')} />
          {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" {...register('phone')} />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <Label>Interested program *</Label>
          <input type="hidden" {...register('interested_program')} />
          <Select value={program || undefined} onValueChange={(v) => setValue('interested_program', v, { shouldValidate: true })}>
            <SelectTrigger>
              <SelectValue placeholder="Select a program" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((c) => (
                <SelectItem key={c.slug} value={c.slug}>
                  {locale === 'ar' && c.title_ar ? c.title_ar : c.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.interested_program && (
            <p className="text-sm text-destructive">{errors.interested_program.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Preferred language *</Label>
        <input type="hidden" {...register('preferred_language')} />
        <Select value={language} onValueChange={(v) => setValue('preferred_language', v as 'en' | 'ar', { shouldValidate: true })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ar">العربية</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" rows={5} {...register('message')} />
      </div>

      {error && (
        <p className="border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full bg-ink text-white hover:bg-ink-soft sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="me-2 h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          'Send inquiry'
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        This form sends an inquiry to our admissions team. It is not a confirmed enrollment.
      </p>
    </form>
  );
}

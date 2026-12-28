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
import { applicationSchema, type ApplicationValues } from '@/lib/validation';
import { useLocale } from '@/components/locale-provider';
import { courses } from '@/lib/courses';

export function ApplicationForm({ defaultProgram = '' }: { defaultProgram?: string }) {
  const { locale } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      program_slug: defaultProgram,
      preferred_language: locale,
      notes: '',
    },
  });

  const program = watch('program_slug');
  const language = watch('preferred_language');

  const onSubmit = async (values: ApplicationValues) => {
    setError(null);
    const supabase = createClient();
    const { error: insertError } = await supabase.from('applications').insert({
      full_name: values.full_name,
      email: values.email,
      phone: values.phone,
      program_slug: values.program_slug,
      preferred_language: values.preferred_language,
      notes: values.notes || null,
    });
    if (insertError) {
      setError('Your application could not be submitted. Please try again.');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center border border-gold/40 bg-card p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-gold" />
        <h3 className="mt-4 font-display text-2xl">Application received</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thank you for applying to GPT Academy. Our admissions team will review your application
          and contact you to schedule the admissions conversation.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          Submitting an application is not a confirmed enrollment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app_full_name">Full name *</Label>
          <Input id="app_full_name" {...register('full_name')} />
          {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="app_email">Email *</Label>
          <Input id="app_email" type="email" {...register('email')} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app_phone">Phone *</Label>
          <Input id="app_phone" type="tel" {...register('phone')} />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <Label>Program *</Label>
          <input type="hidden" {...register('program_slug')} />
          <Select value={program || undefined} onValueChange={(v) => setValue('program_slug', v, { shouldValidate: true })}>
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
          {errors.program_slug && <p className="text-sm text-destructive">{errors.program_slug.message}</p>}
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
        <Label htmlFor="app_notes">Notes</Label>
        <Textarea id="app_notes" rows={4} placeholder="Anything the admissions team should know" {...register('notes')} />
      </div>

      {error && (
        <p className="border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full bg-gold text-ink hover:bg-gold-soft sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="me-2 h-4 w-4 animate-spin" />
            Submitting…
          </>
        ) : (
          'Submit application'
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        Submitting this application starts the admissions process. It is not a confirmed enrollment.
      </p>
    </form>
  );
}

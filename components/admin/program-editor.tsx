'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { createClient } from '@/lib/supabase/client';
import { categories } from '@/lib/courses';
import type { ProgramRecord } from '@/types';

const programSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers and dashes only'),
  title_en: z.string().min(2, 'English title is required'),
  title_ar: z.string().optional().or(z.literal('')),
  description_en: z.string().min(10, 'Description is required'),
  description_ar: z.string().optional().or(z.literal('')),
  category_slug: z.string().min(1, 'Choose a category'),
  level: z.string(),
  duration: z.string().min(1, 'Duration is required'),
  format: z.enum(['in-person', 'online', 'hybrid']),
  language: z.enum(['en', 'ar', 'both']),
  cover_image: z.string().optional().or(z.literal('')),
  price_mad: z.string().optional().or(z.literal('')),
  featured: z.boolean(),
  published: z.boolean(),
  seo_title: z.string().optional().or(z.literal('')),
  seo_description: z.string().optional().or(z.literal('')),
});

type ProgramValues = z.infer<typeof programSchema>;

type Module = { title: string; body: string };

export function ProgramEditor({ program }: { program?: ProgramRecord }) {
  const router = useRouter();
  const [objectives, setObjectives] = useState<string[]>(program?.objectives ?? ['']);
  const [requirements, setRequirements] = useState<string[]>(program?.requirements ?? ['']);
  const [modules, setModules] = useState<Module[]>(program?.curriculum ?? [{ title: '', body: '' }]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register, handleSubmit, setValue, watch,
    formState: { errors },
  } = useForm<ProgramValues>({
    resolver: zodResolver(programSchema),
    defaultValues: program
      ? {
          slug: program.slug,
          title_en: program.title_en,
          title_ar: program.title_ar ?? '',
          description_en: program.description_en,
          description_ar: program.description_ar ?? '',
          category_slug: program.category_slug ?? '',
          level: program.level,
          duration: program.duration,
          format: program.format,
          language: program.language,
          cover_image: program.cover_image ?? '',
          price_mad: program.price_mad != null ? String(program.price_mad) : '',
          featured: program.featured,
          published: program.published,
          seo_title: program.seo_title ?? '',
          seo_description: program.seo_description ?? '',
        }
      : {
          slug: '', title_en: '', title_ar: '', description_en: '', description_ar: '',
          category_slug: '', level: 'foundation', duration: '', format: 'in-person',
          language: 'both', cover_image: '', price_mad: '', featured: false,
          published: false, seo_title: '', seo_description: '',
        },
  });

  const category = watch('category_slug');
  const format = watch('format');
  const language = watch('language');
  const featured = watch('featured');
  const published = watch('published');

  const onSubmit = async (values: ProgramValues) => {
    setError(null);
    setSaving(true);
    const supabase = createClient();
    const payload = {
      slug: values.slug,
      title_en: values.title_en,
      title_ar: values.title_ar || null,
      description_en: values.description_en,
      description_ar: values.description_ar || null,
      category_slug: values.category_slug,
      level: values.level,
      duration: values.duration,
      format: values.format,
      language: values.language,
      objectives: objectives.map((o) => o.trim()).filter(Boolean),
      requirements: requirements.map((r) => r.trim()).filter(Boolean),
      curriculum: modules.filter((m) => m.title.trim() || m.body.trim()),
      cover_image: values.cover_image || null,
      price_mad: values.price_mad ? Number(values.price_mad) : null,
      featured: values.featured,
      published: values.published,
      seo_title: values.seo_title || null,
      seo_description: values.seo_description || null,
    };

    const { error: dbError } = program
      ? await supabase.from('programs').update(payload).eq('id', program.id)
      : await supabase.from('programs').insert(payload);

    if (dbError) {
      setError(`Could not save the program: ${dbError.message}`);
      setSaving(false);
      return;
    }
    router.push('/admin/programs');
    router.refresh();
  };

  const listField = (
    label: string,
    items: string[],
    setItems: (v: string[]) => void,
    placeholder: string
  ) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <Input
            value={item}
            onChange={(e) => {
              const next = [...items];
              next[i] = e.target.value;
              setItems(next);
            }}
            placeholder={placeholder}
          />
          <Button
            type="button" variant="ghost" size="icon"
            onClick={() => setItems(items.filter((_, j) => j !== i))}
            aria-label={`Remove ${label} item`}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => setItems([...items, ''])}>
        <Plus className="me-2 h-3.5 w-3.5" /> Add
      </Button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      {/* Basic info */}
      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Basic information</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pe_slug">URL slug *</Label>
            <Input id="pe_slug" {...register('slug')} placeholder="my-program" />
            {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Category *</Label>
            <input type="hidden" {...register('category_slug')} />
            <Select value={category || undefined} onValueChange={(v) => setValue('category_slug', v, { shouldValidate: true })}>
              <SelectTrigger><SelectValue placeholder="Choose a category" /></SelectTrigger>
              <SelectContent>
                {categories.map((c) => <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.category_slug && <p className="text-sm text-destructive">{errors.category_slug.message}</p>}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pe_title_en">Title (English) *</Label>
            <Input id="pe_title_en" {...register('title_en')} />
            {errors.title_en && <p className="text-sm text-destructive">{errors.title_en.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="pe_title_ar">Title (Arabic)</Label>
            <Input id="pe_title_ar" dir="rtl" {...register('title_ar')} />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pe_desc_en">Description (English) *</Label>
            <Textarea id="pe_desc_en" rows={4} {...register('description_en')} />
            {errors.description_en && <p className="text-sm text-destructive">{errors.description_en.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="pe_desc_ar">Description (Arabic)</Label>
            <Textarea id="pe_desc_ar" dir="rtl" rows={4} {...register('description_ar')} />
          </div>
        </div>
      </section>

      {/* Delivery */}
      <section className="grid gap-5 border border-border bg-card p-6 sm:grid-cols-2">
        <h3 className="sm:col-span-2 font-medium">Delivery</h3>
        <div className="space-y-2">
          <Label htmlFor="pe_duration">Duration *</Label>
          <Input id="pe_duration" {...register('duration')} placeholder="e.g. 8 weeks" />
          {errors.duration && <p className="text-sm text-destructive">{errors.duration.message}</p>}
        </div>
        <div className="space-y-2">
          <Label>Format</Label>
          <input type="hidden" {...register('format')} />
          <Select value={format} onValueChange={(v) => setValue('format', v as ProgramValues['format'])}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="in-person">In person</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Language</Label>
          <input type="hidden" {...register('language')} />
          <Select value={language} onValueChange={(v) => setValue('language', v as ProgramValues['language'])}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">Arabic</SelectItem>
              <SelectItem value="both">English &amp; Arabic</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="pe_price">Price (MAD) — leave empty if not set</Label>
          <Input id="pe_price" type="number" min="0" {...register('price_mad')} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="pe_cover">Cover image URL</Label>
          <Input id="pe_cover" {...register('cover_image')} placeholder="https://…" />
        </div>
      </section>

      {/* Curriculum */}
      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Learning objectives, requirements &amp; curriculum</h3>
        {listField('Learning objectives', objectives, setObjectives, 'What students will be able to do')}
        {listField('Requirements', requirements, setRequirements, 'Prerequisites')}
        <div className="space-y-3">
          <Label>Curriculum modules</Label>
          {modules.map((mod, i) => (
            <div key={i} className="flex gap-2">
              <div className="flex-1 space-y-2">
                <Input
                  value={mod.title}
                  onChange={(e) => {
                    const next = [...modules];
                    next[i] = { ...next[i], title: e.target.value };
                    setModules(next);
                  }}
                  placeholder={`Module ${i + 1} title`}
                />
                <Input
                  value={mod.body}
                  onChange={(e) => {
                    const next = [...modules];
                    next[i] = { ...next[i], body: e.target.value };
                    setModules(next);
                  }}
                  placeholder="Module summary"
                />
              </div>
              <Button
                type="button" variant="ghost" size="icon"
                onClick={() => setModules(modules.filter((_, j) => j !== i))}
                aria-label="Remove module"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button
            type="button" variant="outline" size="sm"
            onClick={() => setModules([...modules, { title: '', body: '' }])}
          >
            <Plus className="me-2 h-3.5 w-3.5" /> Add module
          </Button>
        </div>
      </section>

      {/* Publication + SEO */}
      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Publication &amp; SEO</h3>
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="pe_featured">Featured on homepage</Label>
            <p className="text-xs text-muted-foreground">Featured programs appear in the homepage section.</p>
          </div>
          <Switch id="pe_featured" checked={featured} onCheckedChange={(v) => setValue('featured', v)} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="pe_published">Published</Label>
            <p className="text-xs text-muted-foreground">Published programs appear in the public catalogue.</p>
          </div>
          <Switch id="pe_published" checked={published} onCheckedChange={(v) => setValue('published', v)} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pe_seo_title">SEO title</Label>
            <Input id="pe_seo_title" {...register('seo_title')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pe_seo_desc">SEO description</Label>
            <Input id="pe_seo_desc" {...register('seo_description')} />
          </div>
        </div>
      </section>

      {error && (
        <p className="border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={saving} className="bg-ink text-white hover:bg-ink-soft">
          {saving ? (
            <><Loader2 className="me-2 h-4 w-4 animate-spin" /> Saving…</>
          ) : program ? (
            'Save changes'
          ) : (
            'Create program'
          )}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/admin/programs')}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

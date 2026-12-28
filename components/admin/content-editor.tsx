'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { createClient } from '@/lib/supabase/client';
import type { SiteSettings } from '@/types';

export function ContentEditor({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    hero_title_en: settings.hero_title_en,
    hero_title_ar: settings.hero_title_ar,
    hero_subtitle_en: settings.hero_subtitle_en,
    hero_subtitle_ar: settings.hero_subtitle_ar,
    intro_en: settings.intro_en,
    intro_ar: settings.intro_ar,
    contact_email: settings.contact_email,
    contact_phone: settings.contact_phone,
    whatsapp: settings.whatsapp,
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const save = async () => {
    setSaving(true);
    setSaved(false);
    setError(null);
    const supabase = createClient();
    const { error: dbError } = await supabase
      .from('site_settings')
      .update(form)
      .eq('id', 'default');
    setSaving(false);
    if (dbError) {
      setError('Could not save changes. Please try again.');
      return;
    }
    setSaved(true);
    router.refresh();
  };

  return (
    <div className="max-w-3xl space-y-8">
      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Homepage hero</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ce_hero_en">Hero title (English)</Label>
            <Input id="ce_hero_en" value={form.hero_title_en} onChange={set('hero_title_en')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ce_hero_ar">Hero title (Arabic)</Label>
            <Input id="ce_hero_ar" dir="rtl" value={form.hero_title_ar} onChange={set('hero_title_ar')} />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ce_herosub_en">Hero subtitle (English)</Label>
            <Textarea id="ce_herosub_en" rows={3} value={form.hero_subtitle_en} onChange={set('hero_subtitle_en')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ce_herosub_ar">Hero subtitle (Arabic)</Label>
            <Textarea id="ce_herosub_ar" dir="rtl" rows={3} value={form.hero_subtitle_ar} onChange={set('hero_subtitle_ar')} />
          </div>
        </div>
      </section>

      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Academy introduction</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ce_intro_en">Introduction (English)</Label>
            <Textarea id="ce_intro_en" rows={5} value={form.intro_en} onChange={set('intro_en')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ce_intro_ar">Introduction (Arabic)</Label>
            <Textarea id="ce_intro_ar" dir="rtl" rows={5} value={form.intro_ar} onChange={set('intro_ar')} />
          </div>
        </div>
      </section>

      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Contact details</h3>
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="ce_email">Contact email</Label>
            <Input id="ce_email" type="email" value={form.contact_email} onChange={set('contact_email')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ce_phone">Contact phone</Label>
            <Input id="ce_phone" value={form.contact_phone} onChange={set('contact_phone')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ce_wa">WhatsApp number</Label>
            <Input id="ce_wa" value={form.whatsapp} onChange={set('whatsapp')} placeholder="e.g. 212600000000" />
          </div>
        </div>
      </section>

      {error && (
        <p className="border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>
      )}
      {saved && <p className="text-sm text-green-600">Changes saved. They appear on the public site immediately.</p>}

      <Button onClick={save} disabled={saving} className="bg-ink text-white hover:bg-ink-soft">
        {saving ? (
          <><Loader2 className="me-2 h-4 w-4 animate-spin" /> Saving…</>
        ) : (
          'Save & publish'
        )}
      </Button>
    </div>
  );
}

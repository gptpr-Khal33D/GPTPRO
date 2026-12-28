'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { createClient } from '@/lib/supabase/client';
import type { SiteSettings } from '@/types';

export function SettingsEditor({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    academy_name_en: settings.academy_name_en,
    academy_name_ar: settings.academy_name_ar,
    contact_email: settings.contact_email,
    contact_phone: settings.contact_phone,
    whatsapp: settings.whatsapp,
    facebook_url: settings.facebook_url,
    instagram_url: settings.instagram_url,
    linkedin_url: settings.linkedin_url,
    default_language: settings.default_language,
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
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
      setError('Could not save settings. Please try again.');
      return;
    }
    setSaved(true);
    router.refresh();
  };

  return (
    <div className="max-w-2xl space-y-8">
      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Academy identity</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="se_name_en">Display name (English)</Label>
            <Input id="se_name_en" value={form.academy_name_en} onChange={set('academy_name_en')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="se_name_ar">Display name (Arabic)</Label>
            <Input id="se_name_ar" dir="rtl" value={form.academy_name_ar} onChange={set('academy_name_ar')} />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Default language</Label>
          <Select
            value={form.default_language}
            onValueChange={(v) => setForm((f) => ({ ...f, default_language: v as 'en' | 'ar' }))}
          >
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">العربية (Arabic)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Contact</h3>
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="se_email">Contact email</Label>
            <Input id="se_email" type="email" value={form.contact_email} onChange={set('contact_email')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="se_phone">Contact phone</Label>
            <Input id="se_phone" value={form.contact_phone} onChange={set('contact_phone')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="se_wa">WhatsApp</Label>
            <Input id="se_wa" value={form.whatsapp} onChange={set('whatsapp')} />
          </div>
        </div>
      </section>

      <section className="space-y-5 border border-border bg-card p-6">
        <h3 className="font-medium">Social links</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="se_fb">Facebook URL</Label>
            <Input id="se_fb" value={form.facebook_url} onChange={set('facebook_url')} placeholder="https://facebook.com/…" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="se_ig">Instagram URL</Label>
            <Input id="se_ig" value={form.instagram_url} onChange={set('instagram_url')} placeholder="https://instagram.com/…" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="se_li">LinkedIn URL</Label>
            <Input id="se_li" value={form.linkedin_url} onChange={set('linkedin_url')} placeholder="https://linkedin.com/company/…" />
          </div>
        </div>
      </section>

      {error && (
        <p className="border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>
      )}
      {saved && <p className="text-sm text-green-600">Settings saved.</p>}

      <Button onClick={save} disabled={saving} className="bg-ink text-white hover:bg-ink-soft">
        {saving ? (
          <><Loader2 className="me-2 h-4 w-4 animate-spin" /> Saving…</>
        ) : (
          'Save settings'
        )}
      </Button>
    </div>
  );
}

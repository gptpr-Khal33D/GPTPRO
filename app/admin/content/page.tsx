import { createClient } from '@/lib/supabase/server';
import { ContentEditor } from '@/components/admin/content-editor';
import type { SiteSettings } from '@/types';

export default async function AdminContentPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();

  if (!settings) {
    return (
      <p className="text-muted-foreground">
        Website content is not configured yet. Please try again shortly.
      </p>
    );
  }

  return (
    <div>
      <h2 className="font-display text-2xl">Website content</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Edit the homepage hero, academy introduction and contact details in English and Arabic.
        Changes appear on the public site immediately after saving.
      </p>
      <div className="mt-8">
        <ContentEditor settings={settings as SiteSettings} />
      </div>
    </div>
  );
}

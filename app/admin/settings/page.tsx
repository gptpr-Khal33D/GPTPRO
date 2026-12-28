import { createClient } from '@/lib/supabase/server';
import { SettingsEditor } from '@/components/admin/settings-editor';
import type { SiteSettings } from '@/types';

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();

  if (!settings) {
    return <p className="text-muted-foreground">Settings are not available. Please try again shortly.</p>;
  }

  return (
    <div>
      <h2 className="font-display text-2xl">Settings</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Academy identity, contact channels and default language. No secrets are stored or shown here.
      </p>
      <div className="mt-8">
        <SettingsEditor settings={settings as SiteSettings} />
      </div>
    </div>
  );
}

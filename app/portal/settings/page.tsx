'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PortalSettingsPage() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('saving');
    const form = new FormData(e.currentTarget);
    const fullName = String(form.get('full_name') ?? '');
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setStatus('error');
      return;
    }
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', user.id);
    setStatus(error ? 'error' : 'saved');
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">Account settings</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Update your display name. Your email address cannot be changed here.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="full_name">Full name</Label>
          <Input id="full_name" name="full_name" required minLength={2} />
        </div>
        <Button type="submit" disabled={status === 'saving'} className="bg-ink text-white hover:bg-ink-soft">
          {status === 'saving' ? (
            <>
              <Loader2 className="me-2 h-4 w-4 animate-spin" /> Saving…
            </>
          ) : (
            'Save changes'
          )}
        </Button>
        {status === 'saved' && (
          <p className="text-sm text-green-600">Your name has been updated.</p>
        )}
        {status === 'error' && (
          <p className="text-sm text-destructive">Could not save your changes. Please try again.</p>
        )}
      </form>
    </div>
  );
}

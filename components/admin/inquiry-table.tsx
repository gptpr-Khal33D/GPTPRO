'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, NotebookPen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { createClient } from '@/lib/supabase/client';
import type { Lead } from '@/types';

export function InquiryTable({ leads }: { leads: Lead[] }) {
  const router = useRouter();
  const [updating, setUpdating] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const markHandled = async (id: string, status: string) => {
    setUpdating(id);
    const supabase = createClient();
    const { error } = await supabase.from('leads').update({ status }).eq('id', id);
    setUpdating(null);
    if (!error) router.refresh();
  };

  const saveNotes = async (id: string) => {
    setSavingNote(true);
    const supabase = createClient();
    const { error } = await supabase
      .from('leads')
      .update({ internal_notes: noteDraft || null })
      .eq('id', id);
    setSavingNote(false);
    if (!error) router.refresh();
  };

  if (leads.length === 0) {
    return (
      <div className="border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
        No inquiries yet. Messages from the public contact form appear here.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full min-w-[820px] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Message</th>
            <th className="px-4 py-3">Program</th>
            <th className="px-4 py-3">Lang</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
            <th className="px-4 py-3">Received</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-border/60 last:border-0">
              <td className="px-4 py-3">
                <p className="font-medium">{lead.full_name}</p>
                <p className="text-xs text-muted-foreground">{lead.email}</p>
                {lead.phone && <p className="text-xs text-muted-foreground">{lead.phone}</p>}
              </td>
              <td className="max-w-[240px] px-4 py-3">
                <p className="truncate text-muted-foreground">{lead.message || '—'}</p>
              </td>
              <td className="px-4 py-3">{lead.interested_program ?? '—'}</td>
              <td className="px-4 py-3">
                <Badge variant="secondary" className="uppercase">{lead.preferred_language}</Badge>
              </td>
              <td className="px-4 py-3">
                {updating === lead.id ? (
                  <Loader2 className="h-4 w-4 animate-spin text-gold" />
                ) : (
                  <Badge
                    className={
                      lead.status === 'handled'
                        ? 'border-none bg-green-100 text-green-800'
                        : 'border-none bg-amber-100 text-amber-800'
                    }
                  >
                    {lead.status}
                  </Badge>
                )}
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-1">
                  <Button
                    variant="ghost" size="sm"
                    disabled={updating === lead.id}
                    onClick={() => markHandled(lead.id, lead.status === 'handled' ? 'new' : 'handled')}
                    title={lead.status === 'handled' ? 'Mark as new' : 'Mark as handled'}
                  >
                    <Check className="h-4 w-4 text-gold" />
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost" size="sm"
                        className="text-muted-foreground hover:text-gold"
                        onClick={() => setNoteDraft(lead.internal_notes ?? '')}
                      >
                        <NotebookPen className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Internal notes — {lead.full_name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor={`lead-notes-${lead.id}`}>Notes (visible to admins only)</Label>
                          <Textarea
                            id={`lead-notes-${lead.id}`}
                            rows={5}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                          />
                        </div>
                        <Button onClick={() => saveNotes(lead.id)} disabled={savingNote} className="bg-ink text-white hover:bg-ink-soft">
                          {savingNote ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save notes'}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {new Date(lead.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, NotebookPen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { createClient } from '@/lib/supabase/client';
import type { Application } from '@/types';

const statusStyle: Record<string, string> = {
  new: 'bg-amber-100 text-amber-800',
  contacted: 'bg-blue-100 text-blue-800',
  accepted: 'bg-green-100 text-green-800',
  declined: 'bg-red-100 text-red-800',
  enrolled: 'bg-gold/20 text-gold-deep',
};

const STATUSES = ['new', 'contacted', 'accepted', 'declined', 'enrolled'] as const;

export function EnrollmentTable({ applications }: { applications: Application[] }) {
  const router = useRouter();
  const [updating, setUpdating] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    const supabase = createClient();
    const { error } = await supabase.from('applications').update({ status }).eq('id', id);
    setUpdating(null);
    if (!error) router.refresh();
  };

  const saveNotes = async (id: string) => {
    setSavingNote(true);
    const supabase = createClient();
    const { error } = await supabase
      .from('applications')
      .update({ internal_notes: noteDraft || null })
      .eq('id', id);
    setSavingNote(false);
    if (!error) router.refresh();
  };

  if (applications.length === 0) {
    return (
      <div className="border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
        No enrollment requests match your filters. New applications from the public admissions form appear here.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full min-w-[820px] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-3">Applicant</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Program</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Notes</th>
            <th className="px-4 py-3">Received</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id} className="border-b border-border/60 last:border-0">
              <td className="px-4 py-3 font-medium">{app.full_name}</td>
              <td className="px-4 py-3 text-muted-foreground">
                <div>{app.email}</div>
                <div className="text-xs">{app.phone}</div>
              </td>
              <td className="px-4 py-3">{app.program_slug ?? '—'}</td>
              <td className="px-4 py-3">
                {updating === app.id ? (
                  <Loader2 className="h-4 w-4 animate-spin text-gold" />
                ) : (
                  <Select value={app.status} onValueChange={(v) => updateStatus(app.id, v)}>
                    <SelectTrigger className="h-8 w-36">
                      <Badge className={`border-none capitalize ${statusStyle[app.status] ?? ''}`}>
                        {app.status}
                      </Badge>
                    </SelectTrigger>
                    <SelectContent>
                      {STATUSES.map((s) => (
                        <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </td>
              <td className="px-4 py-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost" size="sm"
                      className="text-muted-foreground hover:text-gold"
                      onClick={() => setNoteDraft(app.internal_notes ?? '')}
                    >
                      <NotebookPen className="me-1.5 h-3.5 w-3.5" />
                      {app.internal_notes ? 'View' : 'Add'}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Internal notes — {app.full_name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="notes-${app.id}">Notes (visible to admins only)</Label>
                        <Textarea
                          id={`notes-${app.id}`}
                          rows={5}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                        />
                      </div>
                      <Button onClick={() => saveNotes(app.id)} disabled={savingNote} className="bg-ink text-white hover:bg-ink-soft">
                        {savingNote ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save notes'}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {new Date(app.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { createClient } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/badge';
import type { Profile } from '@/types';

const roleStyle: Record<string, string> = {
  super_admin: 'bg-gold/20 text-gold-deep',
  academy_admin: 'bg-blue-100 text-blue-800',
  instructor: 'bg-purple-100 text-purple-800',
  student: 'bg-secondary text-secondary-foreground',
};

export default async function AdminStudentsPage() {
  const supabase = await createClient();
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return <p className="text-destructive">Could not load students. Please try again.</p>;
  }

  // Accepted/enrolled applications per email give "enrolled programs" context.
  const { data: apps } = await supabase
    .from('applications')
    .select('email, program_slug, status')
    .in('status', ['accepted', 'enrolled']);

  const enrolledByEmail = new Map<string, string[]>();
  for (const app of apps ?? []) {
    const list = enrolledByEmail.get(app.email) ?? [];
    if (app.program_slug) list.push(app.program_slug);
    enrolledByEmail.set(app.email, list);
  }

  return (
    <div>
      <div>
        <h2 className="font-display text-2xl">Students</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Registered platform accounts. Roles are managed in the database; enrolled programs
          reflect accepted applications.
        </p>
      </div>

      {profiles && profiles.length > 0 ? (
        <div className="mt-8 overflow-x-auto border border-border bg-card">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Enrolled programs</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {(profiles as Profile[]).map((p) => {
                const enrolled = enrolledByEmail.get(p.email) ?? [];
                return (
                  <tr key={p.id} className="border-b border-border/60 last:border-0">
                    <td className="px-4 py-3 font-medium">{p.full_name || '—'}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.email}</td>
                    <td className="px-4 py-3">
                      <Badge className={`border-none capitalize ${roleStyle[p.role] ?? ''}`}>
                        {p.role.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      {enrolled.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {enrolled.map((slug) => (
                            <Badge key={slug} variant="secondary" className="text-xs">{slug}</Badge>
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">None yet</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(p.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
          No registered accounts yet.
        </div>
      )}
    </div>
  );
}

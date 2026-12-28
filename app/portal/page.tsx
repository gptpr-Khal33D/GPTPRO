import { CalendarDays, Clock, GraduationCap, Megaphone } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

export default async function PortalHomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user!.id)
    .maybeSingle();

  const firstName = profile?.full_name?.split(' ')[0] || 'there';

  return (
    <div>
      <h1 className="font-display text-3xl">Welcome, {firstName}</h1>
      <p className="mt-2 text-muted-foreground">
        Your learning journey starts here. Course access will appear once you are enrolled in a program.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: GraduationCap, label: 'Enrolled courses', value: '0' },
          { icon: Clock, label: 'Learning hours', value: '0' },
          { icon: CalendarDays, label: 'Upcoming sessions', value: '—' },
          { icon: Megaphone, label: 'Announcements', value: '—' },
        ].map((s) => (
          <div key={s.label} className="border border-border bg-card p-6">
            <s.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <p className="mt-4 font-display text-3xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 border border-dashed border-border bg-card p-10 text-center">
        <GraduationCap className="mx-auto h-10 w-10 text-gold/60" strokeWidth={1.5} />
        <h2 className="mt-4 font-display text-2xl">No enrollments yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          When the academy confirms your enrollment in a program, it will appear here along with
          your curriculum, progress and announcements. We do not simulate enrollment — this
          section reflects real records only.
        </p>
        <a
          href="/programs"
          className="mt-6 inline-block bg-gold px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-gold-soft"
        >
          Browse programs
        </a>
      </div>
    </div>
  );
}

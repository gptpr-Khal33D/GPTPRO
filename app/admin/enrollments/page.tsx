import { createClient } from '@/lib/supabase/server';
import { EnrollmentTable } from '@/components/admin/enrollment-table';
import type { Application } from '@/types';

export default async function AdminEnrollmentsPage({
  searchParams,
}: {
  searchParams: { status?: string; program?: string };
}) {
  const supabase = await createClient();
  let query = supabase.from('applications').select('*').order('created_at', { ascending: false });

  if (searchParams.status && searchParams.status !== 'all') {
    query = query.eq('status', searchParams.status);
  }
  if (searchParams.program && searchParams.program !== 'all') {
    query = query.eq('program_slug', searchParams.program);
  }

  const { data: applications, error } = await query;

  if (error) {
    return <p className="text-destructive">Could not load enrollment requests. Please try again.</p>;
  }

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'New', value: 'new' },
    { label: 'Contacted', value: 'contacted' },
    { label: 'Accepted', value: 'accepted' },
    { label: 'Declined', value: 'declined' },
    { label: 'Enrolled', value: 'enrolled' },
  ];

  const buildHref = (params: { status?: string; program?: string }) => {
    const sp = new URLSearchParams();
    if (params.status) sp.set('status', params.status);
    if (params.program) sp.set('program', params.program);
    const qs = sp.toString();
    return `/admin/enrollments${qs ? `?${qs}` : ''}`;
  };

  return (
    <div>
      <div>
        <h2 className="font-display text-2xl">Enrollments</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Review applications from the public admissions form and move them through the workflow.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {filters.map((f) => {
          const active = (searchParams.status ?? 'all') === f.value;
          return (
            <a
              key={f.value}
              href={buildHref({ status: f.value, program: searchParams.program })}
              className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-gold bg-gold/10 text-gold-deep'
                  : 'border-border bg-card text-muted-foreground hover:border-gold/50'
              }`}
            >
              {f.label}
            </a>
          );
        })}
      </div>

      <div className="mt-6">
        <EnrollmentTable applications={(applications ?? []) as Application[]} />
      </div>
    </div>
  );
}

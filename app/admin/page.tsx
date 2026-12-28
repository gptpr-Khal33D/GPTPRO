import Link from 'next/link';
import { ArrowRight, FileText, GraduationCap, Mail, Plus, Users } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { getPublishedPrograms } from '@/lib/programs';

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const [programsRes, appsRes, leadsRes, studentsRes, recentLeadsRes] = await Promise.all([
    supabase.from('programs').select('id', { count: 'exact', head: true }),
    supabase.from('applications').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('leads').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'student'),
    supabase.from('leads').select('full_name, interested_program, created_at').order('created_at', { ascending: false }).limit(5),
  ]);

  const { data: allPrograms } = await supabase.from('programs').select('title_en, published');
  const publishedCount = allPrograms?.filter((p) => p.published).length ?? 0;
  const programs = await getPublishedPrograms();

  const stats = [
    { icon: GraduationCap, label: 'Published programs', value: publishedCount, href: '/admin/programs' },
    { icon: FileText, label: 'New enrollment requests', value: appsRes.count ?? 0, href: '/admin/enrollments' },
    { icon: Mail, label: 'New inquiries', value: leadsRes.count ?? 0, href: '/admin/inquiries' },
    { icon: Users, label: 'Registered students', value: studentsRes.count ?? 0, href: '/admin/students' },
  ];

  const quickActions = [
    { href: '/admin/programs/new', label: 'Create program', icon: Plus },
    { href: '/admin/enrollments', label: 'Review enrollments', icon: FileText },
    { href: '/admin/content', label: 'Edit homepage', icon: ArrowRight },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl">Overview</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Live counts calculated from stored records.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickActions.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="flex items-center gap-2 border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-gold hover:text-gold-deep"
            >
              <a.icon className="h-4 w-4" />
              {a.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="border border-border bg-card p-6 transition-colors hover:border-gold/50">
            <s.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <p className="mt-4 font-display text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h3 className="font-medium">Recent inquiries</h3>
            <Link href="/admin/inquiries" className="text-sm text-gold hover:underline">View all</Link>
          </div>
          {recentLeadsRes.data && recentLeadsRes.data.length > 0 ? (
            <ul className="divide-y divide-border/60">
              {recentLeadsRes.data.map((lead, i) => (
                <li key={i} className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <div>
                    <p className="font-medium">{lead.full_name}</p>
                    <p className="text-xs text-muted-foreground">{lead.interested_program ?? 'General inquiry'}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No inquiries yet. Submissions from the public contact form appear here.
            </div>
          )}
        </div>

        <div className="border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h3 className="font-medium">Published programs</h3>
            <Link href="/admin/programs" className="text-sm text-gold hover:underline">Manage</Link>
          </div>
          {programs.length > 0 ? (
            <ul className="divide-y divide-border/60">
              {programs.slice(0, 5).map((p) => (
                <li key={p.id} className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <span className="font-medium">{p.title_en}</span>
                  <span className="text-xs text-muted-foreground">{p.duration}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No published programs yet. Create your first program to populate the public catalogue.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

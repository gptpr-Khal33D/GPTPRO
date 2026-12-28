import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { AdminShell } from '@/components/admin/admin-shell';

export const metadata = { title: 'Admin Central' };

const ADMIN_ROLES = ['academy_admin', 'super_admin'] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Server-side authorization on every /admin request: only admins pass.
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/signin?next=/admin');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .maybeSingle();

  const role = profile?.role;
  if (!role || !(ADMIN_ROLES as readonly string[]).includes(role)) {
    redirect('/portal');
  }

  return (
    <AdminShell userName={profile?.full_name || user.email || 'Admin'} userRole={role}>
      {children}
    </AdminShell>
  );
}

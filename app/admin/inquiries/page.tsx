import { createClient } from '@/lib/supabase/server';
import { InquiryTable } from '@/components/admin/inquiry-table';
import type { Lead } from '@/types';

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const supabase = await createClient();
  let query = supabase.from('leads').select('*').order('created_at', { ascending: false });

  if (searchParams.status && searchParams.status !== 'all') {
    query = query.eq('status', searchParams.status);
  }

  const { data: leads, error } = await query;

  if (error) {
    return <p className="text-destructive">Could not load inquiries. Please try again.</p>;
  }

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'New', value: 'new' },
    { label: 'Handled', value: 'handled' },
  ];

  return (
    <div>
      <div>
        <h2 className="font-display text-2xl">Inquiries</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Messages submitted through the public contact form.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {filters.map((f) => {
          const active = (searchParams.status ?? 'all') === f.value;
          return (
            <a
              key={f.value}
              href={`/admin/inquiries?status=${f.value}`}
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
        <InquiryTable leads={(leads ?? []) as Lead[]} />
      </div>
    </div>
  );
}

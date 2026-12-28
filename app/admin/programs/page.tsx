import Link from 'next/link';
import { Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { categories } from '@/lib/courses';

export default async function AdminProgramsPage() {
  const supabase = await createClient();
  const { data: programs, error } = await supabase
    .from('programs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return <p className="text-destructive">Could not load programs. Please try again.</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl">Programs</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {programs?.length ?? 0} total · {programs?.filter((p) => p.published).length ?? 0} published
          </p>
        </div>
        <Button asChild className="bg-ink text-white hover:bg-ink-soft">
          <Link href="/admin/programs/new">
            <Plus className="me-2 h-4 w-4" /> Create program
          </Link>
        </Button>
      </div>

      {programs && programs.length > 0 ? (
        <div className="mt-8 overflow-x-auto border border-border bg-card">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((p) => {
                const cat = categories.find((c) => c.slug === p.category_slug);
                return (
                  <tr key={p.id} className="border-b border-border/60 last:border-0">
                    <td className="px-4 py-3">
                      <p className="font-medium">{p.title_en}</p>
                      {p.title_ar && <p className="text-xs text-muted-foreground" dir="rtl">{p.title_ar}</p>}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{cat?.name ?? p.category_slug ?? '—'}</td>
                    <td className="px-4 py-3">{p.duration}</td>
                    <td className="px-4 py-3">{p.price_mad != null ? `${p.price_mad} MAD` : 'Not set'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        {p.published ? (
                          <Badge className="border-none bg-green-100 text-green-800">Published</Badge>
                        ) : (
                          <Badge variant="secondary">Draft</Badge>
                        )}
                        {p.featured && <Badge className="border-none bg-gold/20 text-gold-deep">Featured</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/programs/${p.id}`} className="text-gold hover:underline">Edit</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">No programs yet.</p>
          <Button asChild variant="outline" className="mt-4 border-gold text-gold hover:bg-gold hover:text-ink">
            <Link href="/admin/programs/new">Create your first program</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

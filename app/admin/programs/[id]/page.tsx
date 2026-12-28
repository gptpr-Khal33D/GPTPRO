import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { ProgramEditor } from '@/components/admin/program-editor';
import type { ProgramRecord } from '@/types';

export default async function EditProgramPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: program } = await supabase
    .from('programs')
    .select('*')
    .eq('id', params.id)
    .maybeSingle();

  if (!program) notFound();

  return (
    <div className="max-w-4xl">
      <Link href="/admin/programs" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold">
        <ArrowLeft className="h-4 w-4" /> Back to programs
      </Link>
      <h2 className="mt-4 font-display text-2xl">Edit program</h2>
      <p className="mt-1 text-sm text-muted-foreground">{(program as ProgramRecord).title_en}</p>
      <div className="mt-8">
        <ProgramEditor program={program as ProgramRecord} />
      </div>
    </div>
  );
}

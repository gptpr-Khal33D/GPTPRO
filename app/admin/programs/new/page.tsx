import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ProgramEditor } from '@/components/admin/program-editor';

export default function NewProgramPage() {
  return (
    <div className="max-w-4xl">
      <Link href="/admin/programs" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold">
        <ArrowLeft className="h-4 w-4" /> Back to programs
      </Link>
      <h2 className="mt-4 font-display text-2xl">Create program</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill in the details below. The program appears in the public catalogue once published.
      </p>
      <div className="mt-8">
        <ProgramEditor />
      </div>
    </div>
  );
}

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BookOpen, Settings } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { LocaleProvider } from '@/components/locale-provider';
import { SignOutButton } from '@/components/auth/sign-out-button';

export const metadata = { title: 'Student Portal' };

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/signin?next=/portal');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .maybeSingle();

  const initials = (profile?.full_name || user.email || '?')
    .split(' ')
    .map((p: string) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <LocaleProvider>
      <div className="min-h-screen bg-secondary/30">
        <header className="border-b border-border bg-background">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/portal" className="font-display text-lg">Student Portal</Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link href="/portal" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-gold">
                <BookOpen className="h-4 w-4" /> My Courses
              </Link>
              <Link href="/portal/settings" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-gold">
                <Settings className="h-4 w-4" /> Settings
              </Link>
              {profile?.role && profile.role !== 'student' && (
                <Link href="/admin" className="flex items-center gap-2 text-gold">
                  Admin
                </Link>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button aria-label="Account menu">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gold/15 text-xs text-gold">{initials}</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{profile?.full_name || user.email}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/portal/settings">
                      <Settings className="me-2 h-4 w-4" /> Account settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <SignOutButton />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">{children}</main>
      </div>
    </LocaleProvider>
  );
}

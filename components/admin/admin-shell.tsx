'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3, FileText, GraduationCap, LayoutTemplate, LogOut, Mail,
  Menu, PanelLeftClose, PanelLeftOpen, Search, Settings, Users, X,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LanguageSwitch } from '@/components/language-switch';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

const nav = [
  { href: '/admin', label: 'Overview', icon: BarChart3 },
  { href: '/admin/programs', label: 'Programs', icon: GraduationCap },
  { href: '/admin/enrollments', label: 'Enrollments', icon: FileText },
  { href: '/admin/students', label: 'Students', icon: Users },
  { href: '/admin/inquiries', label: 'Inquiries', icon: Mail },
  { href: '/admin/content', label: 'Website Content', icon: LayoutTemplate },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

const roleLabel: Record<string, string> = {
  academy_admin: 'Academy Administrator',
  super_admin: 'Super Administrator',
};

export function AdminShell({
  children,
  userName,
  userRole,
}: {
  children: React.ReactNode;
  userName: string;
  userRole: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');

  const initials = userName.split(' ').map((p: string) => p[0]).slice(0, 2).join('').toUpperCase();
  const current = nav.find((n) => n.href === pathname) ?? nav.find((n) => n.href !== '/admin' && pathname.startsWith(n.href));

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    if (!q) return;
    if (pathname === '/admin/programs' || pathname === '/admin/enrollments' || pathname === '/admin/inquiries') {
      router.push(`${pathname}?q=${encodeURIComponent(q)}`);
    }
  };

  const sidebarContent = (
    <>
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        {!collapsed && <span className="font-display text-base">GPT Academy Admin</span>}
        <button
          onClick={() => (window.innerWidth < 1024 ? setMobileOpen(false) : setCollapsed((v) => !v))}
          className="text-muted-foreground transition-colors hover:text-gold"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>
      <nav className="flex-1 space-y-1 p-3" aria-label="Admin">
        {nav.map((item) => {
          const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-sm px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-gold/10 font-medium text-gold-deep'
                  : 'text-foreground/70 hover:bg-secondary hover:text-foreground',
                collapsed && 'justify-center px-2'
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-3">
        <Link
          href="/"
          className={cn(
            'flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground',
            collapsed && 'justify-center px-2'
          )}
        >
          <GraduationCap className="h-4 w-4 shrink-0" />
          {!collapsed && 'View public site'}
        </Link>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 z-40 hidden border-r border-border bg-background transition-all duration-200 lg:block',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 start-0 flex w-64 flex-col border-r border-border bg-background">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute end-3 top-4 text-muted-foreground"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className={cn('flex min-h-screen flex-1 flex-col transition-all duration-200', collapsed ? 'lg:ms-16' : 'lg:ms-64')}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
            <button
              onClick={() => setMobileOpen(true)}
              className="text-muted-foreground hover:text-foreground lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate font-display text-lg">{current?.label ?? 'Admin'}</h1>
            <form onSubmit={submitSearch} className="relative ms-auto hidden w-64 md:block">
              <Search className="absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search…"
                className="h-9 bg-secondary/50 ps-9 text-sm"
              />
            </form>
            <div className="ms-auto flex items-center gap-3 md:ms-0">
              <LanguageSwitch />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2" aria-label="Account menu">
                    <span className="hidden text-sm text-foreground/80 sm:block">{userName}</span>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gold/15 text-xs text-gold-deep">{initials}</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel className="flex items-center gap-2">
                    {roleLabel[userRole] ?? userRole}
                    <Badge variant="secondary" className="text-[10px]">{userRole}</Badge>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>
                    <LogOut className="me-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

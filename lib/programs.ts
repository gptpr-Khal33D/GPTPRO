import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ProgramRecord, SiteSettings } from '@/types';

/**
 * Public, read-only catalogue data. These reads are anonymous (RLS limits
 * rows to published programs / public settings), so they intentionally do
 * NOT use the cookie-based server client — that client requires request
 * async storage, which is unavailable during metadata generation.
 * The client is created lazily so builds without runtime env don't crash.
 */
let publicClient: SupabaseClient | null = null;

function client(): SupabaseClient {
  if (!publicClient) {
    publicClient = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  return publicClient;
}

export async function getPublishedPrograms(): Promise<ProgramRecord[]> {
  try {
    const { data, error } = await client()
      .from('programs')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: true });
    if (error) return [];
    return (data ?? []) as ProgramRecord[];
  } catch {
    return [];
  }
}

export async function getProgramBySlug(slug: string): Promise<ProgramRecord | null> {
  try {
    const { data } = await client()
      .from('programs')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    return (data as ProgramRecord) ?? null;
  } catch {
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const { data } = await client()
      .from('site_settings')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();
    return (data as SiteSettings) ?? null;
  } catch {
    return null;
  }
}

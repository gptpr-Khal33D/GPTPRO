# Project Status — GPT Pro Academy

Production domain: https://gptproacademy.com · Primary market: Morocco · Languages: EN (primary), AR (RTL)

## Implemented and verified

### Public website (25 routes, build green)
- Home (`/`) — editorial hero (text editable from admin), positioning, featured programs from the database, six training areas, academy intro, methodology, corporate section, enrollment process, contact CTA.
- Programs catalogue (`/programs`) — server-rendered from the `programs` table (published rows only), with client-side search and category filter.
- Program detail (`/programs/[slug]`) — objectives, curriculum, requirements, duration/format/language, optional MAD price, SEO metadata per program.
- Training areas (`/areas`, `/areas/[slug]`), About, Corporate Training, FAQ, Contact, Admissions, Privacy, Terms.
- Full EN/AR switching with RTL via the header toggle; Arabic Kufi typography.
- Inquiry (`/contact`) and application (`/admissions`) forms — Zod-validated, saved to `leads` / `applications`, honest "not a confirmed enrollment" notices.

### Admin Central (`/admin`, server-gated)
- Collapsible sidebar, top bar with search, EN/AR switch, account menu; responsive desktop/mobile.
- Overview — live counts (published programs, new enrollments, new inquiries, students) + recent inquiries + quick actions.
- Programs — list with publish/featured badges; create/edit via full bilingual editor (titles, descriptions, category, level, duration, format, language, objectives, requirements, curriculum modules, cover image, price MAD, featured/published toggles, SEO fields).
- Enrollments — status filters, inline status updates (new → contacted → accepted/declined/enrolled), internal notes dialog.
- Inquiries — status filters, mark handled, internal notes dialog.
- Students — all accounts with roles and accepted/enrolled programs derived from applications.
- Website Content — hero, intro, contact details editable in EN/AR; saves straight to the public site.
- Settings — academy display name, contact email/phone/WhatsApp, social links, default language.
- Access enforced server-side in the admin layout (database role `academy_admin`/`super_admin`); RLS policies enforce the same rules at the database level.

## Data layer
- `programs` table (seeded with the six sample programs, published) — single source of truth for the public catalogue.
- `site_settings` single-row table powers homepage hero/intro and contact details.
- `applications` status workflow widened (`new/contacted/accepted/declined/enrolled`) with `internal_notes` on both `applications` and `leads`.
- RLS: anonymous reads limited to published programs and site settings; all admin writes require the admin role; public can only insert into `leads`/`applications`.

## Environment variables (names only — values are pre-provisioned)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Local run
- `npm install`
- `npm run dev` — dev server; `npm run build` — production build (verified passing)
- Migrations are applied through the Supabase MCP tool (`supabase/migrations/` holds the SQL record).

## Not done / demo-only / remaining
- **Demo-only:** program cover images are stock photos; the six seeded programs are sample content to be replaced with real academy programs; the admin top-bar search only routes to list pages.
- **Remaining:** pricing display is optional per program (no checkout/payments by design); instructor role has no screens yet; no email notifications; admin UI for role assignment not built (roles set in Supabase dashboard → Table Editor → `profiles` → `role`); no image uploads (cover images by URL).
- FAQ content editing is not yet database-backed (FAQ page is static component data).

## Security hardening (verified)
- Rate limiting: public form submissions are capped at 20 per IP per hour via a SECURITY DEFINER database trigger (`submission_count` table, hashed IPs, built-in `md5()`); buckets older than 24h are cleaned automatically.
- Function lockdown: `handle_new_user` and `guard_public_submission` are SECURITY DEFINER with pinned search paths and EXECUTE revoked from PUBLIC/anon/authenticated.
- Least-privilege grants: anon can only SELECT published `programs`/`site_settings` and INSERT a fixed column list into `leads`/`applications` (no status or internal-notes fields); no anon SELECT on submissions; `submission_count` is fully deny-by-default (no grants, no policies — intentional).
- Database-level input validation: `leads`/`applications` INSERT policies reject rows with bad emails, missing names, or invalid language values, even if the web app is bypassed (verified: junk inserts fail with RLS violation, valid inserts pass).
- HTTP security headers on every route: Content-Security-Policy, Strict-Transport-Security (preload), X-Frame-Options DENY, nosniff, strict Referrer-Policy, restrictive Permissions-Policy.
- Route protection: `/portal` and `/admin` gated by middleware + server-side role checks; admin pages bounce non-admins to the student portal.
- Remaining linter findings: zero warnings; one expected INFO for the internal rate-limit table (no policies by design).
- Security posture: RLS policies verified via migration; no secrets in client code; all admin mutations go through authenticated + policy-checked database access.

## SEO starter pack (verified)
- `sitemap.xml` generated from static routes plus every published program slug (auto-updates as programs are added).
- `robots.txt` allows public pages, disallows `/admin`, `/portal`, `/signin`, `/signup`.
- Canonical URLs on home, programs catalogue and program detail pages; Open Graph and Twitter card metadata; site name template in page titles.
- JSON-LD structured data: EducationalOrganization + WebSite on the homepage, Course schema (with MAD price offers when set) on every program detail page.
- `metadataBase` set to https://gptproacademy.com.

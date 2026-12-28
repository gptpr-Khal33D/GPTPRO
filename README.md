# GPT Academy — Global Professional Training Academy

Premium multilingual professional education platform. English primary, Arabic (RTL) secondary.

## Stack
- Next.js 13 App Router + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (Postgres, auth, RLS)
- React Hook Form + Zod

## Getting started
The dev server runs automatically in Bolt. Environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) are pre-provisioned.

## Structure
- `app/` — routes (public site, `/portal` student area, `/admin` dashboard)
- `components/` — brand, layout, forms, admin, ui (shadcn)
- `lib/` — i18n dictionaries, course catalogue data, Supabase clients, validation
- `types/` — shared domain types
- `supabase/migrations/` — schema + RLS (applied via MCP)

## Status checklist
- [x] Design system (black/white/champagne gold, editorial serif + sans, Arabic Kufi)
- [x] EN/AR language switching with full RTL
- [x] Public site: home, about, programs, areas, corporate, admissions, contact, FAQ, privacy, terms
- [x] Course catalogue + detail pages (6 categories, 6 courses — sample content, clearly marked)
- [x] Inquiry + application forms with Zod validation, saved to `leads` / `applications`
- [x] Student auth (email/password signup, signin, middleware-protected portal)
- [x] Student portal foundation (real enrollment state only — nothing simulated)
- [x] Admin dashboard with server-side role gate (leads, applications, students, courses view)
- [x] Database schema + RLS (leads, applications, profiles; admin-gated reads; public inserts only)

## Known placeholders (replace with verified content)
- Emblem is a placeholder SVG in `components/brand/logo.tsx` — awaiting the official asset
- Footer contact details (email/phone/address)
- Course titles, durations, curricula are structured samples
- Legal pages are templates pending counsel review
- No accreditation, statistics, or testimonials are claimed anywhere

## Roles
`student` (default) · `instructor` · `academy_admin` · `super_admin` — stored in `profiles.role`,
managed server-side. Admin routes check the role in a server layout; hiding buttons is never the security boundary.

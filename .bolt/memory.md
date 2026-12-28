# Project memory

## Product intent & audience

- "GPT Academy 2.0": bilingual (English/Arabic) training academy website built with Next.js.
- Audiences: prospective students, corporate training clients, enrolled students, instructors, and academy admins/managers.
- Public site routes: `/`, `/about`, `/programs`, `/areas`, `/corporate`, `/admissions`, `/contact`, `/faq`, `/privacy`, `/terms` — program detail pages pull from the database catalogue.
- Student area: `/signup`, `/signin`, `/portal`, `/portal/settings`. Anyone who signs up becomes a student by default.
- Admin Central (`/admin`): overview (live counts from real records), full program create/edit (bilingual, curriculum modules, MAD pricing, featured/published toggles, SEO), enrollments pipeline (new → contacted → accepted/declined/enrolled with notes), inquiries CRM, students list, editable website content (hero, intro, contact details in EN/AR), and academy settings.
- Role model: `student` (own portal only), `instructor` (no screens yet), `academy_admin` (full admin dashboard), `super_admin` (same + future admin-account management).
- Priority flow works end-to-end: admin publishes program → visitor sees it and submits inquiry/application → admin manages it in Admin Central.

## Brand personality & voice

- Premium, honest, minimalist luxury — "nothing is faked": zero fabricated data; demo/sample content is clearly marked in PROJECT_STATUS.md.
- Editorial and sophisticated tone fitting a high-end academy.

## Visual design & UX direction

- Palette: deep black, pure white, champagne gold accents.
- Typography: editorial serif headings; Arabic typography handled for RTL.
- Subtle scroll-in animations; premium photography.
- Header language toggle switches instantly between EN/AR including full RTL layout.
- Public catalogue has live search and category filters; program detail pages show curriculum, outcomes, and MAD pricing when set.
- Stack: JSX + Tailwind, shadcn/ui, React hooks, lucide-react icons; no extra UI/icon packages.

## Decisions, constraints & rationale

- **Public vs. authenticated data clients:** public read-only data (published programs, site settings) must be read through a plain anon-key client, not the cookie-based server client — the latter breaks during Next.js metadata generation ("cookies() expects requestAsyncStorage"). Admin/portal pages keep the login-aware client so security is unchanged.
- Avoid initializing the database client at module load; env vars may be absent at build time.
- `metadataBase` belongs in the layout `metadata` export, not the Next config root (this Next version).
- Server-side database client must be awaited in all admin and portal pages.
- Forms persist real submissions to database (Supabase); validation on inquiry and application forms.
- `/admin` gated server-side by database role (`academy_admin` or `super_admin`); unauthorized users bounce to student portal.
- Homepage hero text and featured programs are database-driven; saving admin content updates the public site instantly.
- Role assignment remains manual via Supabase dashboard (`profiles` → `role` column); no admin UI for roles yet.
- Store only auth/role references; no credentials in memory or code comments.
- No destructive changes; project is ready for a Vercel preview.

## Open questions & assumptions

- Official logo, real contact details, verified curriculum, and accreditation documents still pending from owner.
- Six seeded programs use sample content and stock photos — to be replaced via the admin editor.
- Candidate next builds: admin UI/seed script for role assignment, enrollment-confirmation flow (approve application → real enrollment), email notifications, image uploads, database-backed FAQ, inline admin top-bar search filtering, instructor screens.
- User has flagged needing better onboarding/guidance documentation for admins and devs — consider adding a guide page or README section.
- Payments intentionally out of scope for now.
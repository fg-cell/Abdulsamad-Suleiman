# Abdussamad — Digital Identity

A premium, interactive personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, React Three Fiber, and Supabase.

The site is designed as a digital identity platform rather than a conventional student portfolio: cinematic hero, interactive 3D centerpiece, project universe, research lab, learning dashboard, verified-content AI assistant, and a private Supabase-backed content studio.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

Production build:

```powershell
npm run build
npm run start
```

Typecheck:

```powershell
npm run typecheck
```

## What is included

- Cinematic hero with interactive Three.js scene, portrait, animated typography, and resume download.
- Floating navigation, active-section indicator, mobile menu, theme switching, and `Ctrl/Cmd + K` command palette.
- About with interactive biography timeline.
- Technical expertise constellation and skill detail dialogs with qualitative levels.
- Filterable project universe with individual case-study pages.
- Education and experience sections with honest placeholders.
- Research lab with individual notes.
- Venture concepts, Beyond Technology editorial section, and learning dashboard.
- Journal with individual article pages and reading typography.
- Verified-content portfolio assistant (`/api/assistant`). It answers from portfolio content and explicitly refuses to invent credentials.
- Contact form with validation, honeypot, optional Cloudflare Turnstile, and Supabase storage.
- Private admin studio at `/admin` with Supabase Auth and `admin_users` allowlist.
- Portrait upload and resume upload to Supabase Storage.
- Generated PDF resume at `/api/resume` from the current content.
- SEO metadata, sitemap, robots, accessibility, reduced-motion support, error pages, and responsive layouts.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Run `supabase/schema.sql` in the Supabase SQL editor.
4. Create a user in Supabase Authentication → Users.
5. Add that user's UUID to `public.admin_users`:

```sql
insert into public.admin_users (user_id)
values ('YOUR_USER_UUID')
on conflict (user_id) do nothing;
```

6. Restart the dev server and visit `/admin`.

The public site works without Supabase by falling back to the typed content in `src/content/site.ts`. The admin studio and contact storage require Supabase.

### Storage bucket

The schema creates a public `portfolio` bucket for portraits, resumes, and screenshots. The admin studio uploads through a server action using the service role key, so the key is never exposed to the browser.

### Contact form

The contact form stores messages in `public.contact_messages`. Add `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to enable Cloudflare Turnstile. Without Supabase, the API returns a clear configuration error instead of pretending to send.

## Editing content

Everything is editable from `/admin`:

- Identity and portrait
- Biography and timeline
- Education
- Experience
- Projects
- Research
- Skills
- Beyond Technology
- Learning journey
- Ventures
- Journal
- Contact

The admin studio writes a single JSON document to `public.portfolio_content`. The public site reads it server-side and merges it with the typed defaults. Save changes, then use **Preview site** to see the result.

## Content honesty

The content model intentionally distinguishes concepts, prototypes, research, and completed work. No fake testimonials, invented statistics, fabricated awards, or invented professional responsibilities are included. Missing details are marked as pending and can be replaced in the admin studio.

The portrait used on the site is `public/images/abdul.jpg`, copied from `C:\Users\FUJITSU\Pictures\abdul.jpg`. Replace it at any time from the admin studio.

## Project structure

```text
src/
  app/
    admin/              private content studio + auth
    api/                contact, assistant, resume
    blog/               journal index + articles
    projects/           project universe + case studies
    research/           research lab + notes
  components/
    admin/              studio forms and editors
    home/               homepage sections
    layout/             nav, footer, cursor, loader, palette
    pages/              detail-page primitives
    projects/           project universe
    ui/                 shared primitives
  content/site.ts       typed default content
  lib/                  content, assistant, supabase, resume, navigation
supabase/schema.sql     tables, RLS, storage bucket
public/images/          portrait and assets
```

## Deployment

Deploy to Vercel. Add the environment variables above in the Vercel project settings. For Supabase, use the project URL and anon key as public variables, and the service role key as a server-only variable. Do not prefix the service role key with `NEXT_PUBLIC_`.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — lint
- `npm run typecheck` — TypeScript check
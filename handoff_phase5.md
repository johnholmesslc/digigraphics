# Handoff Document: Phase 5 (Supabase SSR & Admin CMS)

**To:** Claude Opus 4.6 (or advanced Full-Stack Agent)
**From:** Lead UI Architect
**Project Context:** We are building a headless Next.js 15 application using Tailwind CSS for a local print shop (DigiGraphics). We have already scaffolded the architecture, Next.js configs, static UI, and portfolio grid layouts.

## Your Mission (Phase 5)
Your sole objective is to establish the secure Content Management System enabling the DigiGraphics staff to upload their work to the live Portfolio grid. You must implement robust Server-Side Rendering (SSR) Authentication using the `@supabase/ssr` package.

### Prerequisites
The environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) are already configured locally in `.env.local`.

---

## Technical Requirements & Tasks

**Task 1: Middleware & SSR Client Setup**
1. Navigate to `/web` directory (`c:\www\digigraphics\web`).
2. Follow Supabase's official Next.js App Router guidelines to construct the `createServerClient` utility inside `utils/supabase/server.ts`.
3. Build a `middleware.ts` file in the root of `/web` that protects any route starting with `/admin(*/)` and redirects unauthenticated users back to `/admin/login`.

**Task 2: The Administration UI**
1. Build `app/admin/login/page.tsx` utilizing a standard Email/Password authentication flow. Connect this to the Supabase client.
2. Build the protected `app/admin/dashboard/page.tsx` interface.
3. Within the dashboard, construct an `<UploadForm />` component. This component must:
    * Accept an image file.
    * Upload the file to a Supabase Storage bucket (assumed name: `portfolio_images`).
    * Retrieve the public URL data.
    * Run an `INSERT` command to the `portfolio_items` table with the URL, Title, and Category ('printing', 'design', or 'mailing'). **Include basic UI to let them also optionally trigger a "DELETE" of an existing item if you have the compute context to add it.**

**Task 3: Dynamic Portfolio Hydration**
1. Currently, `app/portfolio/page.tsx` uses mock data. Refactor this file into a fully dynamic Next.js Server Component. 
2. Execute a Supabase server-side fetch to load all `portfolio_items` directly from the database and pass them down into the grid.

## Architectural Notes & Constraints
*   **Aesthetics:** All components generated must heavily utilize standard Tailwind utilities. Honor the existing light theme (use `bg-white`, `border-gray-200`, and `bg-brand-gold` for primary buttons).
*   **Security:** Ensure the Service Role key is NOT exposed. Use standard server auth patterns.
*   **Dependencies:** You may instruct the user to run `npm install @supabase/supabase-js @supabase/ssr` before you begin generating code.

Good luck locking down the site!

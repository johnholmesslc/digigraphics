# Handoff Document: Phase 2 (Static React Components & Tailwind Basics)

**To:** Gemini 3.1 (Low) or equivalent agent
**From:** Lead UI Architect (Phase 1)
**Project Context:** Modernizing a local print shop website ("DigiGraphics") from Divi/WordPress to a headless Next.js 15 application using Tailwind CSS. 

## Project State
We have successfully scaffolded Phase 1. 
- A fresh Next.js 15 App router structure resides at `c:\www\digigraphics\web`. 
- `next.config.ts` is configured for crisp images. 
- Supabase SQL schemas and architectural docs have been written.

## Your Mission
Your primary goal is to begin the actual UI implementation by generating the static boilerplate components and transforming the provided content inventory into Next.js React components styled with Tailwind CSS.

### Inputs & Assets Given to You
1.  **Content File:** `c:\www\digigraphics\digigraphics_content.md`
    *   This file contains all the scraped textual content from their previous site.
2.  **Codebase:** `c:\www\digigraphics\web`
    *   This is the Next.js target architecture. 

---

## Tasks to Execute

**Task 1: Setup Layout Header & Footer**
1.  Modify `c:\www\digigraphics\web\app\layout.tsx`.
2.  Add a simple `<Header />` navigation bar linking to `/`, `/portfolio`, `/about`, and `/services`.
3.  Add a generic `<Footer />` block containing the shop address: "83 Terry Fox Drive, Unit 2, Kingston, Ontario K7M 8N4" and contact details from the content file.
4.  Style these heavily strictly using standard Tailwind CSS classes. Make it look clean and modern (we are using a dark, moody modern aesthetic). 

**Task 2: Translate Content to Static Pages**
1.  Create `c:\www\digigraphics\web\app\about\page.tsx`. Use the Next.js Server Component pattern. Translate the "About" text from `digigraphics_content.md` into standard Tailwind Typography format (e.g., `<p className="prose lg:prose-xl">...`). 
2.  Create `c:\www\digigraphics\web\app\contact\page.tsx`. Provide a static contact section and business hours.

**Task 3: Create Service "Cards" Component Shells**
1.  In `c:\www\digigraphics\web\app\page.tsx`, clean out the Next.js default boilerplate.
2.  Build three simple Tailwind "Cards" bridging to the three primary services: "Printing and Copying", "Graphic Design", and "Mailing and Direct Marketing". Add basic hover animations (`hover:shadow-lg transition-all`).

**Task 4: Prepare the Handoff for Phase 3**
When you complete your tasks, write a `handoff_to_gemini_flash.md` file summarizing what you accomplished and instructing "Gemini 3 Flash" (the next agent) to connect the `portfolio_items` mock data grid structure to your layouts.

## Constraints
*   **Do NOT** hook up Supabase clients yet.
*   **Do NOT** write the Smart Quoting Tool. 
*   **DO** stick directly to generating UI components and pasting text content gracefully.
*   **DO** use Tailwind exclusively.

Good luck!

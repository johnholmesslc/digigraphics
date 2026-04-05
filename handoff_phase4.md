# Handoff Document: Phase 4 (Smart Quoting Tool)

**To:** Claude 3.5 Sonnet (or equivalent advanced logic agent)
**From:** Lead UI Architect
**Project Context:** Modernizing a local print shop website ("DigiGraphics") into a Next.js 15 application using Tailwind CSS. Phase 1 (Architecture), Phase 2 (Static Pages), and Phase 3 (Portfolio Grid) are complete.

## Your Mission (Phase 4)
Your objective is to implement the **Smart Quoting Tool** architecture. This involves building an interactive Next.js form on the frontend and drafting the logic for a secure Supabase Edge Function (or Next.js Server Action) on the backend to estimate printing costs.

### Required Reading
Please read `c:\www\digigraphics\web\docs\quoting_tool_architecture.md` before beginning. It contains the approved data flow and structure.

---

## Tasks to Execute

**Task 1: Frontend - The Interactive Form Component**
1. Navigate to `c:\www\digigraphics\web`. 
2. Build a highly polished, multi-step interactive React component: `<QuoteForm />`, ideally inside `app/contact/page.tsx` or a new `app/quote/page.tsx`.
3. The form must cleanly collect:
    * **Job Type** (Printing, Design, Mailing)
    * **Dimensions** (Dropdown of standards like 8.5x11, 11x17, plus a "Custom" option).
    * **Paper Stock** (20lb Bond, 100lb Gloss, 14pt Cardstock).
    * **Quantity** (Number input).
4. **Aesthetic Constraint:** Match the existing light theme. The user has introduced custom config colors like `bg-brand-gold`. Please ensure your interactive states (focus, ring) respect `brand-gold` instead of default Next.js blue.

**Task 2: Backend Logic - Estimation Engine**
1.  **If using Next.js Server Actions:** Create `c:\www\digigraphics\web\app\actions\quote.ts`.
2.  **If using Supabase Edge Functions:** Scaffold the function structure in `c:\www\digigraphics\web\supabase\functions\generate-quote\index.ts`.
3.  Write the deterministic math logic to calculate a quote based on the inputs from Task 1. (e.g., standard dimension x stock cost x quantity + base setup fee).
4.  *Crucial:* Implement the AI fallback. If "Custom" dimensions or "Graphic Design" is chosen, draft the payload to pass the complex variables to an LLM provider to return a "labor estimation range $X - $Y". 

**Task 3: Integration & Feedback**
1. Connect the `<QuoteForm />` state to your backend logic to fetch the estimated total instantly on submission.
2. Render the returning estimate inside an elegant "Result Card" with a clear Call to Action to "Email us to finalize this quote."

## Constraints
*   Ensure all components are visually cohesive with the new light-themed brand aesthetic.
*   Do NOT overwrite the existing `layout.tsx` or global settings.
*   Write defensively (e.g., handle errors if the custom quoting AI API goes down).

Good luck bridging the frontend UI with our new deterministic edge-logic!

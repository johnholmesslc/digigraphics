# DigiGraphics Web Architecture Modernization Proposal

## Executive Summary
This proposal outlines a complete modernization strategy for the DigiGraphics web presence. By migrating from a heavily bloated Divi WordPress setup to a modern, decoupled (headless) architecture, we aim to drastically improve SEO performance, eradicate slow load times, and offer an exceptional, interactive user experience. All infrastructure aligns strictly with Canadian data sovereignty requirements.

---

## A. Component Architecture

The frontend will be built using **Next.js (React)** with Server-Side Rendering (SSR) and statically generated pages wherever applicable. Routing will leverage the Next.js App Router.

**1. Global Layout Architecture:**
*   `Layout.tsx`: The outer global shell. Contains the newly styled Next.js-optimized Navigation bar, the persistent Footer (address: 83 Terry Fox Drive, contact details, social links), and Theme/Context Providers.

**2. Main Views & Routing:**
*   **Home View (`app/page.tsx`)**:
    *   `<HeroSection />`: A highly optimized hero graphic utilizing high-res API assets, introducing the 30+ years of local Kingston service.
    *   `<ServicesOverview />`: High-level cards linking to Printing, Graphic Design, and Mailing.
    *   `<TestimonialsCarousel />`: Dynamic client testimonials pulled via SSR.
*   **Services Views (`app/services/[slug]/page.tsx`)**:
    *   A dynamic route generating pages for `printing-and-copying`, `graphic-design`, and `mailing-and-direct-marketing`.
    *   `<ServiceDetail />`: Renders specialized content from the content inventory alongside relevant side-by-side high-res imagery.
*   **Portfolio View (`app/portfolio/page.tsx`)**:
    *   `<PortfolioGrid />`: A masonry or structured CSS Grid showcasing API assets. Connects directly to the Supabase backend to fetch `portfolio_items` and render them using Next.js Image Optimization.
    *   `<PortfolioFilter />`: Client-side interactive filter to sort by Print, Design, or Mailing.

---

## B. Database Schema

For the backend, **Supabase** will be utilized to provide a seamless CMS experience for the DigiGraphics team, strictly hosted in the **`ca-central-1` (Montreal)** region.

**Table: `portfolio_items`**

```sql
-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE public.portfolio_items (
    id uuid DEFAULT public.uuid_generate_v4() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    title text NOT NULL,
    description text,
    category text CHECK (category IN ('printing', 'design', 'mailing', 'other')) NOT NULL,
    image_url text NOT NULL,
    image_alt_text text,
    print_specifications jsonb, 
    -- Example JSONB: {"paper_weight": "100lb Matte Cover", "dimensions": "11x17", "finish": "Aqueous Coating"}
    is_featured boolean DEFAULT false
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access to portfolio items
CREATE POLICY "Public profiles are viewable by everyone." 
ON public.portfolio_items FOR SELECT 
USING ( true );

-- Staff upload policies would be linked to authenticated Supabase Auth roles.
```
*   **Data Sovereignty Note:** The Supabase project initialization parameter for region MUST be set to Montreal (`ca-central-1`). Storage buckets housing the high-resolution images must also be confined to this region.

---

## C. The "Print Quality" UI/UX Strategy

As a print and design business, image sharpness is non-negotiable. Standard web compression often ruins the crispness of print proofs.

**Implementation with Next.js `<Image />`:**
1.  **Device & Image Sizes Configuration:** In `next.config.js`, we will explicitly define `deviceSizes` and `imageSizes` to ensure exactly matching resolutions are served to 4K and Retina displays.
2.  **Quality Parameter:** Instead of the default `quality={75}`, critical portfolio proofs will use `quality={90}` or even `unoptimized={true}` for specific, highly detailed vector-like assets, balancing file size and crispness.
3.  **Loading Strategy:** 
    *   Above-the-fold hero images will use the `priority` attribute to preload.
    *   Below-the-fold images in the portfolio grid will use Next.js' native lazy loading capabilities, preventing the initial page load from blocking.
4.  **Supabase Image Transformation:** If available, we will utilize Supabase Storage's on-the-fly image transformations to resize heavily uncompressed API assets at the CDN level (within Canada), keeping the original pristine file intact on the server.

---

## D. Agentic Workflow Integration: Smart Quoting Tool

To add B2B utility lacking in the WordPress site, we will integrate a Smart Quoting Tool.

**Data Flow:**
1.  **Frontend Form `<QuoteForm />`**: A responsive React component capturing specifications (e.g., Dimensions: 8.5" x 11", Stock: 100lb Gloss, Quantity: 2500, Bleed: Yes).
2.  **Submission**: Form data is sent via a secure POST request to a **Supabase Edge Function** (deployed to `ca-central-1`).
3.  **Validation & Processing**: The Edge Function validates the inputs against predefined pricing matrices stored securely in a Supabase private table.
4.  **Agent / AI Enhancement**: For bespoke requests that fall outside the standard matrix, the Edge Function can securely query a private, fine-tuned LLM endpoint to estimate labor hours or specialized material costs based on historical quotes. 
5.  **Response**: The calculated estimate is returned instantly to the UI, enhancing user engagement and lead conversion, whilst a copy is securely emailed to `service@digigraphics.ca`.

---

## E. Agent Task Delegation Recommendations

To maximize the efficiency of the development cycle, I recommend distributing the workload across available AI agents as follows:

*   **Gemini 3.1 (High)**: 
    *   Lead the overall architectural setup (Next.js initialization, Next Config).
    *   Design complex Row Level Security (RLS) policies within Supabase to ensure data integrity.
    *   Architect the Smart Quoting Tool data flow.
*   **Gemini 3.1 (Low)**: 
    *   Translate the `digigraphics_content.md` file into basic static React components (About, Contact info).
    *   Generate standard Tailwind utility layouts (e.g., standard flexbox/grid containers).
*   **Gemini 3 Flash**: 
    *   Rapidly scaffold repetitive boilerplate code.
    *   Generate mock data structures or seed scripts for the `portfolio_items` table.
    *   Quick, widespread refactoring tasks across multiple files.
*   **Claude Sonnet 4.6 (Thinking)**: 
    *   Develop the intricate UI/UX state logic for the `<PortfolioFilter />` and `<QuoteForm />`.
    *   Write the Supabase Edge Function logic for the Smart Quoting Tool, requiring rigorous step-by-step logic and validation.
*   **Claude Opus 4.6 (Thinking)**: 
    *   Perform high-level code reviews.
    *   Handle highly complex Server-Side Rendering (SSR) data fetching edge cases.
    *   Author comprehensive integration testing suites.
*   **GPT-OSS 120B (Medium)**:
    *   Initial scaffolding of standard components.
    *   Drafting Markdown documentation or READMEs.
    *   Generating basic SQL schema boilerplate.

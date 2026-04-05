System Role: Lead Frontend Architect & Full-Stack Developer
Objective: Propose a modern, high-performance web architecture and component breakdown to replace a legacy WordPress website for a local print and design business.

1. Input Materials Provided:

Content Inventory: Refer to the provided digigraphics_content.md file. This contains the complete, hierarchical text copy scraped from the live site.

Media Assets: Refer to the digigraphics_api_assets directory. These are the uncompressed, high-resolution source images extracted directly from their backend.

2. The Current State (The Problem):
The client is currently running a legacy WordPress instance built entirely on the "Divi" visual page builder. It suffers from heavy DOM bloat, slow load times, and relies on excessive JavaScript to render basic portfolio layouts. It lacks modern utility for their B2B clients.

3. Target Architecture & Mandates (The Solution):
You must design a proposal for a modern, headless architecture adhering to the following strict guidelines:

Frontend Framework: Next.js (React) utilizing Server-Side Rendering (SSR) for maximum SEO performance and instantaneous load times.

Styling: Tailwind CSS for a lightweight, highly responsive, and premium UI.

Backend & CMS: Supabase.

Data Sovereignty (CRITICAL): The entire infrastructure must be Canadian-hosted. The Supabase project must be mapped to ca-central-1 (Montreal). All client assets, vector embeddings, and database rows must reside exclusively in this region.

4. Required Deliverables for the Proposal:
Please analyze the input materials and generate a technical proposal containing the following:

A. Component Architecture: Outline the React component tree for the main views (Home, Services, Portfolio). How will you route the content from digigraphics_content.md into reusable components?

B. Database Schema: Provide the SQL/Supabase schema for a portfolio_items table. It must handle high-res image URLs (from Supabase Storage), categories, and print specifications, allowing their staff to easily upload new work without touching code.

C. The "Print Quality" UI/UX Strategy: The client sells high-end visual design. Detail exactly how the Next.js <Image /> component or similar optimized rendering will be configured to serve the uncompressed API assets crisply on 4K displays while maintaining fast load times.

D. Agentic Workflow Integration Point: Design a data flow for a "Smart Quoting Tool." Explain how a custom form component on the frontend will securely pass user inputs (print dimensions, paper weight, quantity) to a Supabase Edge Function to generate an automated estimate.

E. Recommend what tasks should be done by the following agents:
Gemini 3.1 (High)
Gemini 3.1 (Low)
Gemini 3 Flash
Claude Sonenet 4.6 (Thinking)
Claude Opus 4.6 (Thinking)
GPT-OSS 120B (Medium)
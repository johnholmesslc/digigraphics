# Smart Quoting Tool Architecture

## Overview
The Smart Quoting Tool allows prospective B2B clients to self-serve quotes based on their print and design needs. This mitigates manual quoting delays and improves lead conversion.

## User Flow
1. **Selection:** User visits `/services/printing-and-copying/quote` (or a global quoting modal).
2. **Parameters Input:** User selects predefined parameters through a React component (`<QuoteForm />`).
    * Dimensions (e.g., 8.5" x 11", 11" x 17", custom)
    * Paper Stock (e.g., 20lb Bond, 100lb Gloss Text, 14pt Cardstock)
    * Finishing (Folding, Binding, Laminating, Aqueous Coating)
    * Quantity 
    * Turnaround Time
3. **Estimation Matrix:**
    * For standard combinations, the tool relies on a deterministic pricing matrix (SQL table).
    * For custom dimensions or missing pricing matrices, an AI layer handles estimation.

## Supabase Data Architecture

### `pricing_matrices` table (Conceptual)
```sql
CREATE TABLE pricing_matrices (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    material_type text NOT NULL,
    cost_per_unit numeric(10,4) NOT NULL,
    setup_fee numeric(10,2) DEFAULT 0.00
);
```

### Edge Function Logic (`generate-quote`)
The tool relies on a secure Supabase Edge Function utilizing Deno.

1.  **Receive Payload:** The function receives the JSON payload from the frontend.
2.  **Validate Authorization:** Since this is public, simple rate limiting or reCAPTCHA is validated.
3.  **Process Standard Logic:** If inputs match the discrete `pricing_matrices`, the function calculates `(cost_per_unit * quantity) + setup_fee` recursively for all layers (print, fold, cut).
4.  **AI Fallback (Claude Sonnet 4.6 Endpoint):** If the user selects "Custom" options or "Graphic Design" scoping, the Edge Function constructs a prompt loaded with historical bounding contexts.
    ```javascript
    // Example Node/Deno Prompt injection
    const prompt = `You are the lead printing estimator for DigiGraphics Kingston.
    Calculate an estimate for ${quantity} units of custom spec: '${userCustomDescription}'.
    Given our shop rate is $75/hr and 100lb stock costs us $0.05 per sheet wholesale. Provide a safe markup estimate range.`
    ```
5.  **Return Data:** Responds to the client with an immediate `estimateRange` and `quoteId`.

## Recommended Agent Delegation for Implementation
*   **Database Schema for Matrices:** GPT-OSS 120B (Medium)
*   **Next.js UI Form Component (`<QuoteForm />`):** Gemini 3.1 (Low)
*   **Supabase Edge Function & AI Prompt Eng:** Claude Sonnet 4.6 (Thinking)

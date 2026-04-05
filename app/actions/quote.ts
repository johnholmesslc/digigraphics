"use server";

// ─── Types ────────────────────────────────────────────────────────────────────

export type JobType = "printing" | "graphic_design" | "mailing";

export type Dimension =
  | "8.5x11"
  | "8.5x14"
  | "11x17"
  | "4x6"
  | "5.5x8.5"
  | "custom";

export type PaperStock =
  | "20lb_bond"
  | "60lb_uncoated"
  | "100lb_gloss"
  | "14pt_cardstock";

export type Finishing =
  | "none"
  | "folding"
  | "binding"
  | "laminating"
  | "aqueous";

export type Turnaround = "standard" | "rush" | "same_day";

export interface QuoteInput {
  jobType: JobType;
  dimension: Dimension;
  paperStock: PaperStock;
  finishing: Finishing;
  turnaround: Turnaround;
  quantity: number;
  notes?: string;
}

export interface QuoteResult {
  quoteId: string;
  estimatedTotal?: number;
  estimateRange?: { low: number; high: number };
  isAiEstimate: boolean;
  breakdown: string[];
  disclaimer?: string;
}

// ─── Pricing Tables ───────────────────────────────────────────────────────────

const PAPER_COST: Record<PaperStock, number> = {
  "20lb_bond": 0.05,
  "60lb_uncoated": 0.07,
  "100lb_gloss": 0.10,
  "14pt_cardstock": 0.15,
};

const PAPER_LABEL: Record<PaperStock, string> = {
  "20lb_bond": "20lb Bond",
  "60lb_uncoated": "60lb Uncoated",
  "100lb_gloss": "100lb Gloss",
  "14pt_cardstock": "14pt Cardstock",
};

const DIMENSION_MULTIPLIER: Record<Dimension, number> = {
  "8.5x11": 1.00,
  "5.5x8.5": 0.75,
  "4x6": 0.50,
  "8.5x14": 1.20,
  "11x17": 2.00,
  custom: 1.50, // worst-case for standard path; AI path bypasses this
};

const DIMENSION_LABEL: Record<Dimension, string> = {
  "8.5x11": '8.5" × 11" (Letter)',
  "8.5x14": '8.5" × 14" (Legal)',
  "11x17": '11" × 17" (Tabloid)',
  "4x6": '4" × 6" (Postcard)',
  "5.5x8.5": '5.5" × 8.5" (Half Letter)',
  custom: "Custom Dimensions",
};

const FINISHING_ADDON: Record<Finishing, number> = {
  none: 0.00,
  folding: 0.03,
  binding: 0.15,
  laminating: 0.08,
  aqueous: 0.04,
};

const FINISHING_LABEL: Record<Finishing, string> = {
  none: "No Finishing",
  folding: "Folding",
  binding: "Binding",
  laminating: "Laminating",
  aqueous: "Aqueous Coating",
};

const TURNAROUND_MULTIPLIER: Record<Turnaround, number> = {
  standard: 1.00,
  rush: 1.25,
  same_day: 1.75,
};

const TURNAROUND_LABEL: Record<Turnaround, string> = {
  standard: "Standard (5–7 business days)",
  rush: "Rush (2–3 business days, +25%)",
  same_day: "Same Day (+75%)",
};

const SETUP_FEE = 25.00;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return `$${n.toFixed(2)}`;
}

// ─── AI Fallback Estimator ────────────────────────────────────────────────────
// Phase 4: deterministic mock that models realistic labour ranges.
// Phase 5: replace this with an actual call to an LLM endpoint.

function aiEstimate(input: QuoteInput): { low: number; high: number } {
  const shopRate = 75; // $/hr
  const avgMinPerUnit = input.jobType === "graphic_design" ? 0.5 : 0.15;
  const totalHours = (input.quantity * avgMinPerUnit) / 60;
  const base = totalHours * shopRate + SETUP_FEE;
  return {
    low: Math.round(base * 0.85 * 100) / 100,
    high: Math.round(base * 1.35 * 100) / 100,
  };
}

// ─── Main Server Action ───────────────────────────────────────────────────────

export async function generateQuote(input: QuoteInput): Promise<QuoteResult> {
  const quoteId = crypto.randomUUID().replace(/-/g, "").slice(0, 10);

  // Route to AI path for graphic design or custom dimensions
  const needsAi =
    input.jobType === "graphic_design" || input.dimension === "custom";

  if (needsAi) {
    const range = aiEstimate(input);
    return {
      quoteId,
      estimateRange: range,
      isAiEstimate: true,
      breakdown: [
        `Job Type: ${input.jobType === "graphic_design" ? "Graphic Design" : "Custom Print Job"}`,
        `Quantity: ${input.quantity.toLocaleString()} units`,
        `Turnaround: ${TURNAROUND_LABEL[input.turnaround]}`,
        input.notes ? `Notes: "${input.notes}"` : "",
      ].filter(Boolean),
      disclaimer:
        "This range is an AI-assisted estimate based on our shop rate of $75/hr and standard material costs. " +
        "Final pricing is confirmed when our team reviews your job details.",
    };
  }

  // ── Deterministic Pricing ────────────────────────────────────────────────
  const costPerUnit = PAPER_COST[input.paperStock];
  const dimMultiplier = DIMENSION_MULTIPLIER[input.dimension];
  const finishingAddon = FINISHING_ADDON[input.finishing];
  const turnaroundMultiplier = TURNAROUND_MULTIPLIER[input.turnaround];

  const unitCost = costPerUnit * dimMultiplier + finishingAddon;
  const subtotal = unitCost * input.quantity;
  const beforeSurcharge = subtotal + SETUP_FEE;
  const total = Math.round(beforeSurcharge * turnaroundMultiplier * 100) / 100;

  const breakdown: string[] = [
    `Paper: ${PAPER_LABEL[input.paperStock]} @ ${fmt(costPerUnit)}/sheet × ${dimMultiplier}× (${DIMENSION_LABEL[input.dimension]}) = ${fmt(costPerUnit * dimMultiplier)}/unit`,
    finishingAddon > 0
      ? `Finishing: ${FINISHING_LABEL[input.finishing]} = +${fmt(finishingAddon)}/unit`
      : null,
    `Quantity: ${input.quantity.toLocaleString()} × ${fmt(unitCost)}/unit = ${fmt(subtotal)}`,
    `Setup fee: ${fmt(SETUP_FEE)}`,
    turnaroundMultiplier !== 1
      ? `Turnaround surcharge (${TURNAROUND_LABEL[input.turnaround]}): ×${turnaroundMultiplier}`
      : `Turnaround: ${TURNAROUND_LABEL[input.turnaround]}`,
  ].filter((x): x is string => x !== null);

  return {
    quoteId,
    estimatedTotal: total,
    isAiEstimate: false,
    breakdown,
  };
}

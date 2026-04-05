"use client";

import { useState, useTransition } from "react";
import {
  generateQuote,
  type QuoteInput,
  type QuoteResult,
  type JobType,
  type Dimension,
  type PaperStock,
  type Finishing,
  type Turnaround,
} from "@/app/actions/quote";

// ─── Step indicator ────────────────────────────────────────────────────────────

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              i + 1 < current
                ? "bg-brand-gold text-white"
                : i + 1 === current
                ? "bg-brand-gold text-white ring-4 ring-brand-gold/20"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            {i + 1 < current ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              i + 1
            )}
          </div>
          {i < total - 1 && (
            <div
              className={`h-0.5 w-8 sm:w-16 mx-1 transition-all duration-500 ${
                i + 1 < current ? "bg-brand-gold" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Radio Card ────────────────────────────────────────────────────────────────

function RadioCard({
  id,
  name,
  value,
  checked,
  onChange,
  icon,
  label,
  description,
}: {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  icon: React.ReactNode;
  label: string;
  description: string;
}) {
  return (
    <label
      htmlFor={id}
      className={`relative flex flex-col gap-3 p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
        checked
          ? "border-brand-gold bg-amber-50 shadow-md shadow-brand-gold/10"
          : "border-gray-200 bg-white hover:border-brand-gold/40 hover:bg-gray-50"
      }`}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
          checked ? "bg-brand-gold text-white" : "bg-gray-100 text-gray-500"
        }`}
      >
        {icon}
      </div>
      <div>
        <p className={`font-semibold text-sm ${checked ? "text-brand-gold" : "text-gray-800"}`}>
          {label}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      {checked && (
        <div className="absolute top-3 right-3 w-5 h-5 bg-brand-gold rounded-full flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </label>
  );
}

// ─── Select field ─────────────────────────────────────────────────────────────

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 bg-white
          focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold
          transition-colors duration-150"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Turnaround Card ──────────────────────────────────────────────────────────

function TurnaroundCard({
  value,
  current,
  onClick,
  label,
  sub,
  badge,
}: {
  value: Turnaround;
  current: Turnaround;
  onClick: () => void;
  label: string;
  sub: string;
  badge?: string;
}) {
  const active = value === current;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 min-w-0 text-left p-4 rounded-xl border-2 transition-all duration-200 ${
        active
          ? "border-brand-gold bg-amber-50 shadow-md shadow-brand-gold/10"
          : "border-gray-200 bg-white hover:border-brand-gold/40"
      }`}
    >
      <p className={`font-semibold text-sm ${active ? "text-brand-gold" : "text-gray-800"}`}>
        {label}
      </p>
      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
      {badge && (
        <span
          className={`mt-2 inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
            active ? "bg-brand-gold text-white" : "bg-gray-100 text-gray-500"
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

// ─── Result Card ─────────────────────────────────────────────────────────────

function ResultCard({ result, onReset }: { result: QuoteResult; onReset: () => void }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-gold/10 rounded-full mb-4">
          <svg className="w-8 h-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">Your Estimate</h3>
        <p className="text-gray-500 text-sm">Quote ID: <span className="font-mono">{result.quoteId}</span></p>
      </div>

      {/* Price display */}
      <div className="bg-gradient-to-br from-amber-50 to-white border-2 border-brand-gold/30 rounded-2xl p-6 mb-6">
        {result.isAiEstimate && result.estimateRange ? (
          <div className="text-center">
            <p className="text-sm font-medium text-brand-gold uppercase tracking-wider mb-2">
              AI-Assisted Estimate
            </p>
            <p className="text-4xl font-bold text-gray-900">
              ${result.estimateRange.low.toFixed(0)}
              <span className="text-gray-400 mx-2">–</span>
              ${result.estimateRange.high.toFixed(0)}
            </p>
            <p className="text-gray-500 text-xs mt-1">Estimated range (CAD)</p>
          </div>
        ) : result.estimatedTotal !== undefined ? (
          <div className="text-center">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Estimated Total
            </p>
            <p className="text-5xl font-bold text-brand-gold">
              ${result.estimatedTotal.toFixed(2)}
            </p>
            <p className="text-gray-500 text-xs mt-1">CAD, before applicable taxes</p>
          </div>
        ) : null}
      </div>

      {/* Breakdown */}
      <div className="bg-gray-50 rounded-xl p-5 mb-6">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Breakdown</h4>
        <ul className="space-y-2">
          {result.breakdown.map((line, i) => (
            <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
              <span className="text-brand-gold mt-0.5">›</span>
              {line}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      {result.disclaimer && (
        <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <svg className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-amber-800 leading-relaxed">{result.disclaimer}</p>
        </div>
      )}

      {/* CTA */}
      <a
        href={`mailto:service@digigraphics.ca?subject=Quote Request ${result.quoteId}&body=Hi DigiGraphics team, I have received quote ${result.quoteId} from your website and would like to finalize it.`}
        className="block w-full text-center bg-brand-gold hover:bg-brand-gold/90 text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200 shadow-md shadow-brand-gold/20 mb-4"
      >
        Email Us to Finalize This Quote
      </a>
      <button
        onClick={onReset}
        className="block w-full text-center text-sm text-gray-500 hover:text-brand-gold transition-colors py-2"
      >
        Start a new quote
      </button>
    </div>
  );
}

// ─── Main QuoteForm ────────────────────────────────────────────────────────────

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [jobType, setJobType] = useState<JobType>("printing");
  const [dimension, setDimension] = useState<Dimension>("8.5x11");
  const [paperStock, setPaperStock] = useState<PaperStock>("20lb_bond");
  const [finishing, setFinishing] = useState<Finishing>("none");
  const [turnaround, setTurnaround] = useState<Turnaround>("standard");
  const [quantity, setQuantity] = useState<number>(100);
  const [notes, setNotes] = useState("");

  const TOTAL_STEPS = 3;

  function handleReset() {
    setStep(1);
    setResult(null);
    setError(null);
    setJobType("printing");
    setDimension("8.5x11");
    setPaperStock("20lb_bond");
    setFinishing("none");
    setTurnaround("standard");
    setQuantity(100);
    setNotes("");
  }

  function handleSubmit() {
    setError(null);
    const input: QuoteInput = {
      jobType,
      dimension,
      paperStock,
      finishing,
      turnaround,
      quantity,
      notes,
    };
    startTransition(async () => {
      try {
        const res = await generateQuote(input);
        setResult(res);
      } catch {
        setError("Something went wrong generating your quote. Please call us at 613-548-4546.");
      }
    });
  }

  // ── Render result card ────────────────────────────────────────────────────
  if (result) {
    return <ResultCard result={result} onReset={handleReset} />;
  }

  return (
    <div>
      <StepIndicator current={step} total={TOTAL_STEPS} />

      {/* ── Step 1: Job Type ─────────────────────────────────────────────── */}
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-xl font-bold text-gray-900 mb-1">What can we print for you?</h2>
          <p className="text-gray-500 text-sm mb-6">Select the type of job you need.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <RadioCard
              id="job-printing"
              name="jobType"
              value="printing"
              checked={jobType === "printing"}
              onChange={() => setJobType("printing")}
              label="Printing & Copying"
              description="Flyers, brochures, business cards, and more."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              }
            />
            <RadioCard
              id="job-design"
              name="jobType"
              value="graphic_design"
              checked={jobType === "graphic_design"}
              onChange={() => setJobType("graphic_design")}
              label="Graphic Design"
              description="Logo creation, layout design, and brand assets."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            />
            <RadioCard
              id="job-mailing"
              name="jobType"
              value="mailing"
              checked={jobType === "mailing"}
              onChange={() => setJobType("mailing")}
              label="Mailing & Direct Mail"
              description="End-to-end direct mail campaigns and distribution."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="bg-brand-gold hover:bg-brand-gold/90 text-white font-semibold py-2.5 px-8 rounded-full transition-colors duration-200 flex items-center gap-2 shadow-sm shadow-brand-gold/30"
            >
              Next
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ── Step 2: Specifications ────────────────────────────────────────── */}
      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Job Specifications</h2>
          <p className="text-gray-500 text-sm mb-6">Choose the paper, size, and finishing options.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            {jobType !== "graphic_design" && (
              <SelectField
                id="dimension"
                label="Dimensions"
                value={dimension}
                onChange={(v) => setDimension(v as Dimension)}
                options={[
                  { value: "8.5x11", label: '8.5" × 11" — Letter' },
                  { value: "5.5x8.5", label: '5.5" × 8.5" — Half Letter' },
                  { value: "4x6", label: '4" × 6" — Postcard' },
                  { value: "8.5x14", label: '8.5" × 14" — Legal' },
                  { value: "11x17", label: '11" × 17" — Tabloid' },
                  { value: "custom", label: "Custom (AI estimate)" },
                ]}
              />
            )}
            {jobType !== "graphic_design" && (
              <SelectField
                id="paperStock"
                label="Paper Stock"
                value={paperStock}
                onChange={(v) => setPaperStock(v as PaperStock)}
                options={[
                  { value: "20lb_bond", label: "20lb Bond — Everyday Documents" },
                  { value: "60lb_uncoated", label: "60lb Uncoated — Premium Feel" },
                  { value: "100lb_gloss", label: "100lb Gloss — Brochures & Flyers" },
                  { value: "14pt_cardstock", label: "14pt Cardstock — Business Cards" },
                ]}
              />
            )}
            {jobType !== "graphic_design" && (
              <SelectField
                id="finishing"
                label="Finishing"
                value={finishing}
                onChange={(v) => setFinishing(v as Finishing)}
                options={[
                  { value: "none", label: "None" },
                  { value: "folding", label: "Folding (+$0.03/unit)" },
                  { value: "binding", label: "Binding (+$0.15/unit)" },
                  { value: "laminating", label: "Laminating (+$0.08/unit)" },
                  { value: "aqueous", label: "Aqueous Coating (+$0.04/unit)" },
                ]}
              />
            )}
          </div>

          {/* Turnaround time */}
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-700 mb-3">Turnaround Time</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <TurnaroundCard
                value="standard"
                current={turnaround}
                onClick={() => setTurnaround("standard")}
                label="Standard"
                sub="5–7 business days"
              />
              <TurnaroundCard
                value="rush"
                current={turnaround}
                onClick={() => setTurnaround("rush")}
                label="Rush"
                sub="2–3 business days"
                badge="+25%"
              />
              <TurnaroundCard
                value="same_day"
                current={turnaround}
                onClick={() => setTurnaround("same_day")}
                label="Same Day"
                sub="Call to confirm availability"
                badge="+75%"
              />
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="text-sm text-gray-500 hover:text-gray-900 font-medium flex items-center gap-1.5 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="bg-brand-gold hover:bg-brand-gold/90 text-white font-semibold py-2.5 px-8 rounded-full transition-colors duration-200 flex items-center gap-2 shadow-sm shadow-brand-gold/30"
            >
              Next
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Quantity & Submit ──────────────────────────────────────── */}
      {step === 3 && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Quantity & Details</h2>
          <p className="text-gray-500 text-sm mb-6">
            {jobType === "graphic_design" || dimension === "custom"
              ? "Tell us more about your project so we can build an accurate estimate."
              : "How many copies do you need?"}
          </p>

          <div className="space-y-5 mb-8">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                Quantity
              </label>
              <input
                id="quantity"
                type="number"
                min={1}
                step={50}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 bg-white
                  focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold
                  transition-colors duration-150"
              />
            </div>

            {(jobType === "graphic_design" || dimension === "custom") && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="notes" className="text-sm font-medium text-gray-700">
                  Project Description <span className="text-gray-400">(required for custom/design)</span>
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your project — dimensions, colours, number of pages, artwork details, etc."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 bg-white
                    focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold
                    transition-colors duration-150 resize-none"
                />
              </div>
            )}

            {/* Summary preview */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 text-sm text-gray-600 space-y-1">
              <p className="font-medium text-gray-800 mb-2 text-xs uppercase tracking-wider">Order Summary</p>
              <p>
                <span className="font-medium">Job:</span>{" "}
                {jobType === "printing" ? "Printing & Copying" : jobType === "graphic_design" ? "Graphic Design" : "Mailing & Direct Mail"}
              </p>
              {jobType !== "graphic_design" && (
                <>
                  <p><span className="font-medium">Size:</span> {dimension === "custom" ? "Custom" : dimension}</p>
                  <p><span className="font-medium">Stock:</span> {paperStock.replace(/_/g, " ")}</p>
                  <p><span className="font-medium">Finishing:</span> {finishing}</p>
                </>
              )}
              <p><span className="font-medium">Quantity:</span> {quantity.toLocaleString()}</p>
              <p><span className="font-medium">Turnaround:</span> {turnaround}</p>
            </div>
          </div>

          {error && (
            <div className="flex gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-5">
              <svg className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="text-sm text-gray-500 hover:text-gray-900 font-medium flex items-center gap-1.5 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={isPending}
              className="bg-brand-gold hover:bg-brand-gold/90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-8 rounded-full transition-all duration-200 flex items-center gap-2 shadow-sm shadow-brand-gold/30"
            >
              {isPending ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Calculating…
                </>
              ) : (
                <>
                  Get My Estimate
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

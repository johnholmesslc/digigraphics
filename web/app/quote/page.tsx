import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote | DigiGraphics Kingston",
  description:
    "Instantly estimate the cost of your print, design, or mailing project with DigiGraphics' Smart Quoting Tool. Standard jobs get a live price; custom work gets an AI-assisted range.",
};

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <section className="bg-white border-b border-gray-200 py-16 md:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-gold uppercase tracking-widest mb-3">
              Smart Quoting Tool
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-black mb-5">
              Get an Instant{" "}
              <span className="text-brand-gold">Estimate</span>
            </h1>
            <p className="text-gray-500 text-lg md:text-xl">
              Tell us about your project in three quick steps and we'll calculate
              a price on the spot — no waiting, no back-and-forth.
            </p>
          </div>
        </div>
        {/* Decorative blob */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 opacity-30 pointer-events-none">
          <div className="w-[500px] h-[500px] bg-brand-gold rounded-full blur-[140px]" />
        </div>
      </section>

      {/* Form section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Left — form card */}
            <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl shadow-sm p-8 md:p-10">
              <QuoteForm />
            </div>

            {/* Right — trust sidebar */}
            <aside className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-gray-900 mb-4 text-lg">Why use our tool?</h2>
                <ul className="space-y-4">
                  {[
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      ),
                      title: "Instant Pricing",
                      desc: "Standard jobs return a live price in seconds.",
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      ),
                      title: "AI-Powered for Complex Jobs",
                      desc: "Custom sizes or design work get a smart labor-range estimate.",
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      title: "30+ Years of Experience",
                      desc: "Our pricing reflects fair, transparent rates built over three decades.",
                    },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-9 h-9 bg-brand-gold/10 text-brand-gold rounded-lg flex items-center justify-center">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-gold rounded-2xl p-6 text-white">
                <h2 className="font-bold text-lg mb-2">Prefer to talk to us?</h2>
                <p className="text-sm text-white/80 mb-4">
                  Our team is available Monday–Friday to answer all your printing questions.
                </p>
                <a
                  href="tel:613-548-4546"
                  className="flex items-center gap-2 font-bold text-lg hover:underline"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  613-548-4546
                </a>
                <p className="text-xs text-white/60 mt-3">
                  Mon–Thu 8:00am–5:00pm · Fri 8:00am–1:00pm
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

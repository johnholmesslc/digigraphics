import PortfolioGrid from "@/components/PortfolioGrid";
import { createClient } from "@/utils/supabase/server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | DigiGraphics Kingston",
  description: "Explore our diverse portfolio of high-quality printing, graphic design, and direct mailing projects for businesses in Kingston and beyond.",
};

// Fallback data in case Supabase is unreachable
const FALLBACK_ITEMS = [
  {
    id: "fallback-1",
    title: "Premium Business Cards",
    category: "printing",
    description: "High-quality, thick cardstock with custom finishes for local Kingston professionals.",
    image_url: "/portfolio/business_card.jpg",
  },
  {
    id: "fallback-2",
    title: "Corporate Brochures",
    category: "printing",
    description: "Elegant multi-page brochures designed to tell your brand story.",
    image_url: "/portfolio/brochure.jpg",
  },
  {
    id: "fallback-3",
    title: "Large Format Banners",
    category: "printing",
    description: "Durable, high-resolution banners and stands for indoor and outdoor display.",
    image_url: "/portfolio/banners.jpg",
  },
  {
    id: "fallback-4",
    title: "Brand Identity Design",
    category: "design",
    description: "Custom logo development and brand guidelines for a consistent market presence.",
    image_url: "/portfolio/logo-design.png",
  },
  {
    id: "fallback-5",
    title: "Creative Layouts",
    category: "design",
    description: "Expertly structured layouts for magazines, advertisements, and digital content.",
    image_url: "/portfolio/creative-layouts.png",
  },
  {
    id: "fallback-6",
    title: "Event Poster Series",
    category: "design",
    description: "Vibrant, attention-grabbing posters designed for local events and promotions.",
    image_url: "/portfolio/event-poster.jpg",
  },
  {
    id: "fallback-7",
    title: "Direct Mail Campaigns",
    category: "mailing",
    description: "Targeted mailing solutions from design to distribution, reaching your customers directly.",
    image_url: "/portfolio/direct-mail.jpg",
  },
  {
    id: "fallback-8",
    title: "Promotional Postcards",
    category: "mailing",
    description: "Personalized postcard campaigns with high-gloss finishes and smart tracking.",
    image_url: "/portfolio/postcards.jpg",
  },
  {
    id: "fallback-9",
    title: "Integrated Marketing Mailers",
    category: "mailing",
    description: "Comprehensive mailer sets combining print quality with strategic marketing intent.",
    image_url: "/portfolio/integrated-mail.jpg",
  },
];

export default async function PortfolioPage() {
  let items = FALLBACK_ITEMS;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("portfolio_items")
      .select("id, title, category, description, image_url")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      items = data;
    }
  } catch {
    // Supabase unreachable — gracefully fall back to static data
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 border-b border-gray-200 py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-black mb-6">
              Our Proven <span className="text-brand-gold">Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
              For over 30 years, we've helped Kingston businesses stand out with 
              precision printing and visionary design. Browse some of our recent favorite 
              projects below.
            </p>
          </div>
        </div>
        
        {/* Decorative elements to match home page */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-40 pointer-events-none">
          <div className="w-[500px] h-[500px] bg-brand-gold-soft rounded-full blur-[100px]" />
        </div>
      </section>

      {/* Main Content Area */}
      <main className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioGrid items={items} />
        </div>
      </main>

      {/* CTA Section */}
      <section className="py-24 border-t border-gray-100 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">Ready to start your project?</h2>
          <p className="text-gray-600 mb-10 text-lg">
            Whether it's a simple business card or a complex direct mail campaign, 
            we have the expertise to get it done right—on time, every time.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="/contact" 
              className="bg-brand-gold hover:bg-brand-gold/90 text-white font-medium py-3 px-10 rounded-full transition-all duration-300 shadow-xl shadow-brand-gold/20"
            >
              Get a Free Quote
            </a>
            <a 
              href="/services" 
              className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-900 font-medium py-3 px-10 rounded-full transition-all duration-300 shadow-sm"
            >
              Discover Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

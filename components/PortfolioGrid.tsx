"use client";

import { useState } from "react";
import Image from "next/image";

type Category = "all" | "printing" | "design" | "mailing";

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string | null;
  image_url: string;
}

const categories: { label: string; value: Category }[] = [
  { label: "All Works", value: "all" },
  { label: "Printing", value: "printing" },
  { label: "Design", value: "design" },
  { label: "Mailing", value: "mailing" },
];

export default function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredItems = activeCategory === "all" 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setActiveCategory(category.value)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
              activeCategory === category.value
                ? "bg-brand-gold border-brand-gold text-white shadow-lg shadow-brand-gold/20"
                : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-black shadow-sm"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 transition-all duration-500 hover:border-brand-gold/50 hover:shadow-2xl hover:shadow-brand-gold/10 shadow-sm"
          >
            {/* Image Container */}
            <div className="aspect-[4/3] relative overflow-hidden">
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content */}
            <div className="p-6 relative">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                  {item.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-gold transition-colors duration-300">
                {item.title}
              </h3>
              {item.description && (
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                  {item.description}
                </p>
              )}
              
              {/* Subtle accent line */}
              <div className="mt-6 w-0 h-0.5 bg-brand-gold transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <p className="text-neutral-500 italic">No items found in this category.</p>
        </div>
      )}
    </div>
  );
}

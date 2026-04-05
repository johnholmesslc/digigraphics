import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gray-50 border-b border-gray-200 py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-black mb-6">
              Kingston's Most Dependable Printer
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl">
              For more than 30 years, DigiGraphics has been Kingston’s most dependable and innovative printer. 
              On time. Every time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services" className="bg-brand-gold hover:bg-brand-gold/90 text-white font-medium py-3 px-8 rounded-full transition-colors duration-200 shadow-sm">
                Our Services
              </Link>
              <Link href="/quote" className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-900 font-medium py-3 px-8 rounded-full transition-colors duration-200 shadow-sm">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
        {/* Abstract decorative element */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 opacity-40 pointer-events-none">
          <div className="w-[600px] h-[600px] bg-brand-gold-soft rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Services Section Shells */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">Our Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From business cards to bulk mailings, our team can take your project from start to finish.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:shadow-brand-gold/5 hover:border-brand-gold/30 transition-all duration-300">
              <div className="h-12 w-12 bg-brand-gold-soft text-brand-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Printing and Copying</h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-900 transition-colors">
                High quality print materials for all your personal and business needs. Fast, reliable, and precise.
              </p>
              <Link href="/services/printing" className="text-brand-gold font-medium inline-flex items-center group-hover:text-brand-gold/80">
                Learn More 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Card 2 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:shadow-brand-gold/5 hover:border-brand-gold/30 transition-all duration-300">
              <div className="h-12 w-12 bg-brand-gold-soft text-brand-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Graphic Design</h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-900 transition-colors">
                Professional creative designs that make your brand stand out and grab attention.
              </p>
              <Link href="/services/design" className="text-brand-gold font-medium inline-flex items-center group-hover:text-brand-gold/80">
                Learn More 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Card 3 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:shadow-brand-gold/5 hover:border-brand-gold/30 transition-all duration-300">
              <div className="h-12 w-12 bg-brand-gold-soft text-brand-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Mailing and Direct Marketing</h3>
              <p className="text-gray-600 mb-6 group-hover:text-gray-900 transition-colors">
                End-to-end direct mail solutions to reach your customers effectively and consistently.
              </p>
              <Link href="/services/mailing" className="text-brand-gold font-medium inline-flex items-center group-hover:text-brand-gold/80">
                Learn More 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

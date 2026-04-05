import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-6">
          Our <span className="text-brand-gold">Services</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Our team can take your project from start to finish, working with you to create high quality materials that get results. Large or small, we have the experience to get your job done right.
        </p>
      </div>

      <div className="space-y-16">
        {/* Service 1 */}
        <div id="printing" className="flex flex-col md:flex-row gap-8 items-center bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-200">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-black mb-4">Printing and Copying</h2>
            <p className="text-gray-600 mb-6 text-lg">
              From high-volume commercial runs to short-run digital copying, we utilize state-of-the-art equipment to ensure your materials are crisp, vibrant, and delivered on time.
            </p>
            <ul className="space-y-2 mb-8 text-gray-700">
              <li className="flex items-center gap-2">✓ Business Cards & Stationery</li>
              <li className="flex items-center gap-2">✓ Brochures, Flyers, & Posters</li>
              <li className="flex items-center gap-2">✓ Large Format Banners & Signs</li>
              <li className="flex items-center gap-2">✓ Manuals, Booklets, & Reports</li>
            </ul>
            <Link href="/contact" className="bg-brand-gold text-white px-6 py-3 rounded-full font-medium shadow hover:bg-brand-gold/90 transition-colors">
              Request a Print Quote
            </Link>
          </div>
          <div className="md:w-1/2 aspect-video bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center text-gray-400">
            [See Portfolio for Examples]
          </div>
        </div>

        {/* Service 2 */}
        <div id="design" className="flex flex-col md:flex-row-reverse gap-8 items-center bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-black mb-4">Graphic Design</h2>
            <p className="text-gray-600 mb-6 text-lg">
              Our professional in-house design team will help bring your vision to life. Whether you need a simple flyer tweaked or a complete brand overhaul, we have the creative expertise to make you stand out.
            </p>
            <ul className="space-y-2 mb-8 text-gray-700">
              <li className="flex items-center gap-2">✓ Logo & Brand Identity Creation</li>
              <li className="flex items-center gap-2">✓ Layout & Typesetting</li>
              <li className="flex items-center gap-2">✓ Marketing Material Design</li>
              <li className="flex items-center gap-2">✓ File Pre-flight & Setup</li>
            </ul>
            <Link href="/contact" className="bg-brand-gold text-white px-6 py-3 rounded-full font-medium shadow hover:bg-brand-gold/90 transition-colors">
              Discuss Your Design Needs
            </Link>
          </div>
          <div className="md:w-1/2 aspect-video bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center text-gray-400">
             [See Portfolio for Examples]
          </div>
        </div>

        {/* Service 3 */}
        <div id="mailing" className="flex flex-col md:flex-row gap-8 items-center bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-200">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-black mb-4">Mailing & Direct Marketing</h2>
            <p className="text-gray-600 mb-6 text-lg">
              Streamline your marketing campaigns with our end-to-end direct mail solutions. We handle the printing, addressing, sorting, and delivery to the post office so you can focus on your business.
            </p>
            <ul className="space-y-2 mb-8 text-gray-700">
              <li className="flex items-center gap-2">✓ Personalized Variable Data Printing</li>
              <li className="flex items-center gap-2">✓ Addressed Admail & Unaddressed Delivery</li>
              <li className="flex items-center gap-2">✓ Envelope Stuffing & Inserting</li>
              <li className="flex items-center gap-2">✓ Postal Sorting & Preparation</li>
            </ul>
            <Link href="/contact" className="bg-brand-gold text-white px-6 py-3 rounded-full font-medium shadow hover:bg-brand-gold/90 transition-colors">
              Start a Mailing Campaign
            </Link>
          </div>
          <div className="md:w-1/2 aspect-video bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center text-gray-400">
             [See Portfolio for Examples]
          </div>
        </div>
      </div>
    </div>
  );
}

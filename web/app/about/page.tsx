export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-8">
        About <span className="text-brand-gold">DigiGraphics</span>
      </h1>
      <div className="prose lg:prose-xl prose-p:text-gray-600">
        <p>
          For more than 30 years, DigiGraphics has been Kingston’s most dependable and innovative printer, providing superior print communication materials designed and produced by a team of the region’s most trusted experts and professionals.
        </p>
        <p>
          Our team can take your project from start to finish, working with you to create high quality materials that get results. Large or small, from graphic design to printing of all types through to top quality direct mail solutions, we have the experience to get your job done right.
        </p>
        <p className="font-semibold text-black text-2xl mt-8">
          On time. Every time.
        </p>
        <p className="text-brand-gold">
          100% locally owned and operated.
        </p>
      </div>
    </div>
  );
}

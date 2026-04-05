import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="DigiGraphics Logo" width={220} height={50} className="w-52 h-auto object-contain" priority />
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8 h-full items-center">
            <Link href="/" className="text-gray-600 hover:text-black transition-all duration-200 text-sm font-medium relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/services" className="text-gray-600 hover:text-black transition-all duration-200 text-sm font-medium relative group">
              Services
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/portfolio" className="text-gray-600 hover:text-black transition-all duration-200 text-sm font-medium relative group">
              Portfolio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-black transition-all duration-200 text-sm font-medium relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-black transition-all duration-200 text-sm font-medium relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/quote"
              className="ml-2 bg-brand-gold hover:bg-brand-gold/90 text-white text-sm font-semibold py-2 px-5 rounded-full transition-colors duration-200 shadow-sm"
            >
              Get a Quote
            </Link>
          </nav>
          <div className="md:hidden flex items-center">
             <button className="text-gray-600 hover:text-black">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

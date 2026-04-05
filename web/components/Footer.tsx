import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <Image src="/logo.png" alt="DigiGraphics Logo" width={180} height={40} className="w-40 h-auto object-contain" />
            </div>
            <p className="text-slate-600 text-sm mb-4">
              100% locally owned and operated. For more than 30 years, DigiGraphics has been Kingston’s most dependable and innovative printer.
            </p>
          </div>
          <div>
            <h4 className="text-gray-900 font-bold mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <address className="not-italic text-sm text-slate-600 space-y-2">
              <p>83 Terry Fox Drive, Unit 2</p>
              <p>Kingston, Ontario K7M 8N4</p>
              <p className="pt-2">
                <a href="mailto:service@digigraphics.ca" className="hover:text-black transition-colors block">
                  Email: service@digigraphics.ca
                </a>
              </p>
              <p>
                <a href="tel:613-548-4546" className="hover:text-black transition-colors block">
                  Phone: 613-548-4546
                </a>
              </p>
            </address>
          </div>
          <div>
            <h4 className="text-gray-900 font-bold mb-4 text-sm uppercase tracking-wider">Hours</h4>
            <div className="text-sm text-slate-600 space-y-2">
              <p className="flex justify-between">
                <span>Mon - Thu</span>
                <span>8:00am to 5:00pm</span>
              </p>
              <p className="flex justify-between">
                <span>Friday</span>
                <span>8:00am to 1:00pm</span>
              </p>
              <p className="flex justify-between">
                <span>Weekends</span>
                <span>Closed</span>
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center md:text-left text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} DigiGraphics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

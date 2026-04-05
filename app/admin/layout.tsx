import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | DigiGraphics",
  description: "DigiGraphics content management system.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-gold flex items-center justify-center">
                <span className="text-white font-bold text-sm">DG</span>
              </div>
              <div>
                <span className="text-sm font-bold text-gray-900 tracking-tight">
                  DigiGraphics
                </span>
                <span className="ml-2 text-xs font-medium text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded-full">
                  Admin
                </span>
              </div>
            </div>

            {/* Nav links */}
            <nav className="flex items-center gap-6">
              <a
                href="/admin/dashboard"
                className="text-sm font-medium text-gray-600 hover:text-brand-gold transition-colors"
              >
                Dashboard
              </a>
              <a
                href="/"
                className="text-sm font-medium text-gray-400 hover:text-gray-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Site ↗
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main>{children}</main>
    </div>
  );
}

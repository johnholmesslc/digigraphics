import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { signOut } from "@/app/admin/actions";
import UploadForm from "@/components/admin/UploadForm";
import PortfolioManager from "@/components/admin/PortfolioManager";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  // Verify auth (middleware should catch this, but defense-in-depth)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Fetch existing portfolio items
  const { data: items, error } = await supabase
    .from("portfolio_items")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Portfolio Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Signed in as{" "}
            <span className="font-medium text-gray-700">{user.email}</span>
          </p>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="text-sm font-medium text-gray-500 hover:text-red-500 border border-gray-200 hover:border-red-200 px-4 py-2 rounded-xl transition-all cursor-pointer"
          >
            Sign Out
          </button>
        </form>
      </div>

      {/* Two-column layout on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Upload Form — narrower column */}
        <div className="lg:col-span-2">
          <UploadForm />
        </div>

        {/* Portfolio Manager — wider column */}
        <div className="lg:col-span-3">
          <PortfolioManager items={items ?? []} />
          {error && (
            <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              Failed to load portfolio items: {error.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

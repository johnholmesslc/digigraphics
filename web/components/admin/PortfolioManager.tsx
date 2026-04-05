"use client";

import { useState } from "react";
import Image from "next/image";
import { deletePortfolioItem } from "@/app/admin/actions";
import { useRouter } from "next/navigation";

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string | null;
  image_url: string;
  created_at: string;
}

export default function PortfolioManager({
  items,
}: {
  items: PortfolioItem[];
}) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const router = useRouter();

  const handleDelete = async (item: PortfolioItem) => {
    setDeletingId(item.id);
    setFeedback(null);

    // Extract the storage path from the full URL
    // URL format: https://<ref>.supabase.co/storage/v1/object/public/portfolio_images/<filename>
    const urlParts = item.image_url.split("/portfolio_images/");
    const imagePath = urlParts.length > 1 ? urlParts[1] : "";

    const result = await deletePortfolioItem(item.id, imagePath);

    if (result.error) {
      setFeedback(`Failed to delete "${item.title}": ${result.error}`);
    } else {
      setFeedback(`"${item.title}" has been removed.`);
    }

    setDeletingId(null);
    setConfirmId(null);
    router.refresh();
  };

  const categoryBadgeColor: Record<string, string> = {
    printing: "bg-blue-50 text-blue-700 border-blue-200",
    design: "bg-purple-50 text-purple-700 border-purple-200",
    mailing: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Portfolio Items
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {items.length} item{items.length !== 1 ? "s" : ""} in the database.
          </p>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <div className="mx-6 mt-4 text-sm px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-700">
          {feedback}
        </div>
      )}

      {items.length === 0 ? (
        <div className="p-12 text-center">
          <svg
            className="w-12 h-12 text-gray-200 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
            />
          </svg>
          <p className="text-gray-400 text-sm">
            No portfolio items yet. Use the upload form to add your first
            project.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors"
            >
              {/* Thumbnail */}
              <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 relative shrink-0">
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 truncate">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                      categoryBadgeColor[item.category] ??
                      "bg-gray-50 text-gray-600 border-gray-200"
                    }`}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(item.created_at).toLocaleDateString("en-CA")}
                  </span>
                </div>
              </div>

              {/* Delete */}
              <div className="shrink-0">
                {confirmId === item.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete(item)}
                      disabled={deletingId === item.id}
                      className="text-xs font-medium text-white bg-red-500 hover:bg-red-600 disabled:opacity-50 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      {deletingId === item.id ? "Deleting…" : "Confirm"}
                    </button>
                    <button
                      onClick={() => setConfirmId(null)}
                      className="text-xs font-medium text-gray-500 hover:text-gray-700 px-2 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmId(item.id)}
                    className="text-xs font-medium text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

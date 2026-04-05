"use client";

import { useState, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  { label: "Printing", value: "printing" },
  { label: "Design", value: "design" },
  { label: "Mailing", value: "mailing" },
] as const;

export default function UploadForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>("printing");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    if (selected) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selected);
    } else {
      setPreview(null);
    }
  };

  const resetForm = () => {
    setTitle("");
    setCategory("printing");
    setDescription("");
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setFeedback(null);

    try {
      const supabase = createClient();

      // Generate a unique filename
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("portfolio_images")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Get the public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("portfolio_images").getPublicUrl(fileName);

      // Insert into portfolio_items
      const { error: insertError } = await supabase
        .from("portfolio_items")
        .insert({
          title,
          category,
          description: description || null,
          image_url: publicUrl,
        });

      if (insertError) throw insertError;

      setFeedback({
        type: "success",
        message: `"${title}" has been added to the portfolio.`,
      });
      resetForm();
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Upload failed. Please retry.",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-900">Add Portfolio Item</h2>
        <p className="text-sm text-gray-500 mt-1">
          Upload a new project to the public portfolio grid.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Feedback */}
        {feedback && (
          <div
            className={`text-sm px-4 py-3 rounded-xl flex items-start gap-2 ${
              feedback.type === "success"
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700"
            }`}
          >
            <span>{feedback.type === "success" ? "✓" : "✕"}</span>
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Title */}
        <div>
          <label
            htmlFor="upload-title"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Title <span className="text-red-400">*</span>
          </label>
          <input
            id="upload-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold transition-all placeholder:text-gray-400"
            placeholder="e.g. Premium Business Cards"
          />
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="upload-category"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Category <span className="text-red-400">*</span>
          </label>
          <select
            id="upload-category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold transition-all cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="upload-description"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Description{" "}
            <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <textarea
            id="upload-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold transition-all resize-none placeholder:text-gray-400"
            placeholder="Brief project description..."
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Image <span className="text-red-400">*</span>
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-brand-gold/50 transition-colors">
            {preview ? (
              <div className="space-y-3">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-48 mx-auto rounded-lg object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="text-sm text-red-500 hover:text-red-600 font-medium cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <svg
                  className="w-10 h-10 text-gray-300 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                <p className="text-sm text-gray-500">
                  Click or drag an image here
                </p>
                <p className="text-xs text-gray-400">
                  PNG, JPG, or WebP up to 10MB
                </p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              required={!file}
              onChange={handleFileChange}
              className={preview ? "hidden" : "absolute inset-0 w-full h-full opacity-0 cursor-pointer"}
              style={!preview ? { position: "relative" } : {}}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={uploading || !file}
          className="w-full bg-brand-gold hover:bg-brand-gold/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-brand-gold/20 text-sm cursor-pointer"
        >
          {uploading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Uploading…
            </span>
          ) : (
            "Upload to Portfolio"
          )}
        </button>
      </form>
    </div>
  );
}

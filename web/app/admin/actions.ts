"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function deletePortfolioItem(id: string, imagePath: string) {
  const supabase = await createClient();

  // Verify the user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized" };
  }

  // Delete the image from storage
  if (imagePath) {
    const { error: storageError } = await supabase.storage
      .from("portfolio_images")
      .remove([imagePath]);

    if (storageError) {
      console.error("Storage delete error:", storageError);
      // Continue with DB delete even if storage delete fails
    }
  }

  // Delete the row from portfolio_items
  const { error: dbError } = await supabase
    .from("portfolio_items")
    .delete()
    .eq("id", id);

  if (dbError) {
    return { error: dbError.message };
  }

  revalidatePath("/admin/dashboard");
  revalidatePath("/portfolio");
  return { success: true };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
}

import { createClient } from "@supabase/supabase-js";

// These are read from environment variables set in a local .env file
// (see SETUP.md). Never hardcode the Supabase keys directly in source.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fails loudly in dev rather than silently breaking every query later.
  console.error(
    "Missing Supabase env vars. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Name of the storage bucket holding product images.
export const PRODUCT_IMAGE_BUCKET = "product-images";

export function getPublicImageUrl(path: string | null): string | undefined {
  if (!path) return undefined;
  const { data } = supabase.storage.from(PRODUCT_IMAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

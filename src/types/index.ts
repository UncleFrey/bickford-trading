export type ProductCategory = "pipes" | "fittings" | "couplings" | "crimping-machinery";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string | null;
  spec_size: string | null;      // e.g. "1/2\" - 2\"" bore/thread size
  pressure_rating: string | null; // e.g. "350 bar"
  image_path: string | null;      // path within Supabase storage bucket
  image_url?: string;             // resolved public URL, populated client-side
  in_stock: boolean;
  featured: boolean;
  created_at: string;
}

export type EmergencyStatus = "new" | "acknowledged" | "en_route" | "resolved";

export interface EmergencyAlert {
  id: string;
  created_at: string;
  caller_name: string;
  caller_phone: string;
  breakdown_details: string;
  latitude: number | null;
  longitude: number | null;
  location_accuracy: number | null;
  status: EmergencyStatus;
  admin_notes: string | null;
}

export interface SiteContentBlock {
  id: string;         // e.g. "hero", "about", "services_intro"
  heading: string | null;
  body: string | null;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
}

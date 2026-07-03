import { useEffect, useState, useCallback } from "react";
import { supabase, getPublicImageUrl } from "../lib/supabaseClient";
import type { Product, ProductCategory } from "../types";

interface UseProductsOptions {
  category?: ProductCategory | "all";
}

export function useProducts({ category = "all" }: UseProductsOptions = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    let query = supabase.from("products").select("*").order("created_at", { ascending: false });
    if (category !== "all") {
      query = query.eq("category", category);
    }

    const { data, error: fetchError } = await query;

    if (fetchError) {
      setError(fetchError.message);
      setProducts([]);
    } else {
      const withImages = (data ?? []).map((p) => ({
        ...p,
        image_url: getPublicImageUrl(p.image_path),
      }));
      setProducts(withImages);
    }
    setLoading(false);
  }, [category]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { SiteContentBlock } from "../types";

/** Fetches one editable copy block (e.g. "hero", "about") by id. */
export function useSiteContent(id: string) {
  const [content, setContent] = useState<SiteContentBlock | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    supabase
      .from("site_content")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (active) {
          setContent(data);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { content, loading };
}

/** Fetches every editable content block — used by the admin content editor. */
export function useAllSiteContent() {
  const [blocks, setBlocks] = useState<SiteContentBlock[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    const { data } = await supabase.from("site_content").select("*").order("id");
    setBlocks(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  async function updateBlock(id: string, heading: string, body: string) {
    const { error } = await supabase
      .from("site_content")
      .update({ heading, body, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (!error) fetchAll();
    return { error: error?.message ?? null };
  }

  return { blocks, loading, refetch: fetchAll, updateBlock };
}

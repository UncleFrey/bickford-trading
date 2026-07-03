import { useEffect, useState, useCallback } from "react";
import { supabase } from "../lib/supabaseClient";
import type { EmergencyAlert, EmergencyStatus } from "../types";

export function useEmergencyAlerts() {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    const { data, error: fetchError } = await supabase
      .from("emergency_alerts")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setAlerts(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAlerts();

    // Live updates so a new breakdown call appears without a refresh.
    const channel = supabase
      .channel("emergency_alerts_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "emergency_alerts" },
        () => fetchAlerts()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchAlerts]);

  async function updateStatus(id: string, status: EmergencyStatus, admin_notes?: string) {
    const { error: updateError } = await supabase
      .from("emergency_alerts")
      .update({ status, ...(admin_notes !== undefined ? { admin_notes } : {}) })
      .eq("id", id);
    if (!updateError) fetchAlerts();
    return { error: updateError?.message ?? null };
  }

  return { alerts, loading, error, refetch: fetchAlerts, updateStatus };
}

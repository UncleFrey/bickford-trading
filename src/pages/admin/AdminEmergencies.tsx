import { MapPin, Phone } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useEmergencyAlerts } from "../../hooks/useEmergencyAlerts";
import type { EmergencyStatus } from "../../types";

const STATUS_OPTIONS: EmergencyStatus[] = ["new", "acknowledged", "en_route", "resolved"];

const STATUS_COLOR: Record<EmergencyStatus, string> = {
  new: "text-hydraulic",
  acknowledged: "text-pressure",
  en_route: "text-pressure",
  resolved: "text-silver",
};

export default function AdminEmergencies() {
  const { alerts, loading, updateStatus } = useEmergencyAlerts();

  return (
    <AdminLayout>
      <p className="spec-label mb-2">Live Feed</p>
      <h1 className="mb-8 text-2xl text-offwhite">Emergency Alerts</h1>

      {loading && <p className="text-sm text-silver">Loading…</p>}
      {!loading && alerts.length === 0 && (
        <p className="text-sm text-silver">No emergency alerts have been filed yet.</p>
      )}

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="border border-line bg-steel p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-lg text-offwhite">{alert.caller_name}</p>
                <a
                  href={`tel:${alert.caller_phone}`}
                  className="mt-1 flex items-center gap-2 font-mono text-sm text-silver hover:text-hydraulic"
                >
                  <Phone size={14} />
                  {alert.caller_phone}
                </a>
              </div>
              <span className={`font-mono text-xs uppercase tracking-widest ${STATUS_COLOR[alert.status]}`}>
                {new Date(alert.created_at).toLocaleString()}
              </span>
            </div>

            <p className="mt-4 text-sm text-offwhite">{alert.breakdown_details}</p>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              {alert.latitude && alert.longitude ? (
                <a
                  href={`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-hydraulic hover:underline"
                >
                  <MapPin size={14} />
                  View Location
                </a>
              ) : (
                <span className="font-mono text-xs uppercase tracking-widest text-silver/60">
                  No location shared
                </span>
              )}

              <select
                value={alert.status}
                onChange={(e) => updateStatus(alert.id, e.target.value as EmergencyStatus)}
                className="border border-line bg-void px-3 py-2 font-mono text-xs uppercase tracking-widest text-offwhite outline-none focus:border-hydraulic"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status.replace("_", " ")}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

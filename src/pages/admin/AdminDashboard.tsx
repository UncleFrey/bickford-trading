import { Link } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import { useProducts } from "../../hooks/useProducts";
import { useEmergencyAlerts } from "../../hooks/useEmergencyAlerts";

export default function AdminDashboard() {
  const { products } = useProducts();
  const { alerts } = useEmergencyAlerts();

  const openAlerts = alerts.filter((a) => a.status === "new" || a.status === "acknowledged");
  const outOfStock = products.filter((p) => !p.in_stock);

  return (
    <AdminLayout>
      <p className="spec-label mb-2">Overview</p>
      <h1 className="mb-8 text-2xl text-offwhite">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/bt-admin/emergencies" className="border border-line bg-steel p-6 hover:border-hydraulic">
          <p className="font-mono text-xs uppercase tracking-widest text-silver">Open Alerts</p>
          <p className="mt-3 font-display text-3xl text-hydraulic">{openAlerts.length}</p>
        </Link>
        <Link to="/bt-admin/products" className="border border-line bg-steel p-6 hover:border-hydraulic">
          <p className="font-mono text-xs uppercase tracking-widest text-silver">Total Products</p>
          <p className="mt-3 font-display text-3xl text-offwhite">{products.length}</p>
        </Link>
        <Link to="/bt-admin/products" className="border border-line bg-steel p-6 hover:border-hydraulic">
          <p className="font-mono text-xs uppercase tracking-widest text-silver">Out Of Stock</p>
          <p className="mt-3 font-display text-3xl text-offwhite">{outOfStock.length}</p>
        </Link>
      </div>

      {openAlerts.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-lg text-offwhite">Recent Emergency Alerts</h2>
          <div className="space-y-2">
            {openAlerts.slice(0, 5).map((alert) => (
              <Link
                key={alert.id}
                to="/bt-admin/emergencies"
                className="flex items-center justify-between border border-line bg-steel px-4 py-3 hover:border-hydraulic"
              >
                <div>
                  <p className="text-sm text-offwhite">{alert.caller_name}</p>
                  <p className="font-mono text-xs text-silver">{alert.breakdown_details.slice(0, 60)}</p>
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-hydraulic">
                  {alert.status}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

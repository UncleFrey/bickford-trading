import type { ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, AlertTriangle, FileText, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const LINKS = [
  { to: "/bt-admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/bt-admin/products", label: "Products", icon: Package },
  { to: "/bt-admin/emergencies", label: "Emergencies", icon: AlertTriangle },
  { to: "/bt-admin/content", label: "Site Content", icon: FileText },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/bt-admin", { replace: true });
  }

  return (
    <div className="flex min-h-screen bg-void">
      <aside className="hidden w-60 flex-col border-r border-line bg-steel p-6 md:flex">
        <p className="mb-8 font-display text-sm uppercase tracking-wide text-offwhite">
          Bickford <span className="text-hydraulic">Admin</span>
        </p>
        <nav className="flex flex-1 flex-col gap-1">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 font-mono text-sm ${
                  isActive ? "bg-hydraulic/10 text-hydraulic" : "text-silver hover:text-offwhite"
                }`
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2 font-mono text-sm text-silver hover:text-hydraulic"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </aside>

      <main className="flex-1 overflow-x-hidden">
        <div className="border-b border-line bg-steel md:hidden">
          <div className="flex items-center justify-between px-6 py-4">
            <p className="font-display text-sm uppercase text-offwhite">Bickford Admin</p>
            <button onClick={handleSignOut} className="text-silver">
              <LogOut size={18} />
            </button>
          </div>
          <nav className="flex gap-4 overflow-x-auto px-6 pb-4">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `whitespace-nowrap font-mono text-xs uppercase tracking-widest ${
                    isActive ? "text-hydraulic" : "text-silver"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="p-6 lg:p-10">{children}</div>
      </main>
    </div>
  );
}

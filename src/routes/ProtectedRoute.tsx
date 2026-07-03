import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-hydraulic" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/bt-admin" replace />;
  }

  return <>{children}</>;
}

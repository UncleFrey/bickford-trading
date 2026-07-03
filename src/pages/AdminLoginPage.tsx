import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLoginPage() {
  const { signIn, session } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (session) {
    navigate("/bt-admin/dashboard", { replace: true });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: signInError } = await signIn(email, password);
    setLoading(false);
    if (signInError) {
      setError(signInError);
    } else {
      navigate("/bt-admin/dashboard", { replace: true });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-void px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm border border-line bg-steel p-8">
        <p className="spec-label mb-2">Restricted</p>
        <h1 className="mb-6 text-xl text-offwhite">Admin Access</h1>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
            />
          </div>
          <div>
            <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-hydraulic">{error}</p>}

        <button disabled={loading} type="submit" className="btn-primary mt-6 w-full justify-center">
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}

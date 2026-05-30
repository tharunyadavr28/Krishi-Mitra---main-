import { createFileRoute, useNavigate, Link, Navigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ShieldCheck, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/login")({
  component: AdminLoginPage,
});

const DEFAULT_ADMIN_EMAIL = "admin@krishimitra.com";
const DEFAULT_ADMIN_PASSWORD = "Admin@123";

function AdminLoginPage() {
  const { user, role, signInWithEmail, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEFAULT_ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  if (user && role === "admin") {
    return <Navigate to="/admin" />;
  }
  if (user && role === "farmer") {
    return <Navigate to="/" />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    const { error: err } = await signInWithEmail(email, password);
    if (err) {
      setLoading(false);
      setError(err);
      return;
    }
    await refreshProfile();
    setLoading(false);
    navigate({ to: "/admin" });
  };

  const createDefaultAdmin = async () => {
    setError("");
    setInfo("");
    setLoading(true);
    const { error: err } = await supabase.auth.signUp({
      email: DEFAULT_ADMIN_EMAIL,
      password: DEFAULT_ADMIN_PASSWORD,
      options: {
        emailRedirectTo: `${window.location.origin}/admin`,
        data: { full_name: "Admin", phone: "admin", preferred_lang: "en", role: "admin" },
      },
    });
    setLoading(false);
    if (err && !err.message.toLowerCase().includes("already")) {
      setError(err.message);
      return;
    }
    setEmail(DEFAULT_ADMIN_EMAIL);
    setPassword(DEFAULT_ADMIN_PASSWORD);
    setInfo("Default admin ready. You can now log in.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-slate-100">
      <div className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">Admin Login</h1>
          <p className="mt-1 text-sm text-slate-400">KrishiMitra Admin Dashboard</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl sm:p-8"
        >
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-200">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-base text-slate-100 outline-none focus:border-indigo-500"
              autoFocus
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-200">Password</span>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-base text-slate-100 outline-none focus:border-indigo-500"
            />
          </label>

          {error && (
            <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm font-medium text-red-300">{error}</p>
          )}
          {info && (
            <p className="rounded-lg bg-emerald-500/15 px-3 py-2 text-sm font-medium text-emerald-300">{info}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-indigo-500 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign in to Admin
          </button>

          <button
            type="button"
            onClick={createDefaultAdmin}
            disabled={loading}
            className="w-full rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-60"
          >
            Create default admin account
          </button>

          <p className="text-center text-xs text-slate-500">
            Default — email: {DEFAULT_ADMIN_EMAIL} · password: {DEFAULT_ADMIN_PASSWORD}
          </p>
        </form>

        <Link
          to="/"
          className="mt-4 block text-center text-sm font-medium text-slate-400 hover:text-slate-200"
        >
          ← Back to farmer app
        </Link>
      </div>
    </div>
  );
}

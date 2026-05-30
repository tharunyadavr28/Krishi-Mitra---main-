import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsers,
});

type Row = {
  id: string;
  full_name: string;
  phone: string;
  preferred_lang: string;
  state: string | null;
  district: string | null;
  created_at: string;
};

function AdminUsers() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      // Fetch only user_ids that have a non-admin role (farmer or user)
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("user_id")
        .in("role", ["farmer", "user"]);
      const ids = (roleData ?? []).map((r: any) => r.user_id);
      if (ids.length === 0) {
        setRows([]);
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("id, full_name, phone, preferred_lang, state, district, created_at")
        .in("id", ids)
        .order("created_at", { ascending: false });

      setRows((data as Row[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Users</h1>
        <p className="text-sm text-slate-400">{rows.length} registered farmers</p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-800 text-left text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Lang</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">Loading…</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">No users yet.</td></tr>
            ) : rows.map((r) => (
              <tr key={r.id} className="border-b border-slate-800 last:border-0">
                <td className="px-4 py-3 font-medium">{r.full_name || "—"}</td>
                <td className="px-4 py-3">{r.phone}</td>
                <td className="px-4 py-3 uppercase text-slate-400">{r.preferred_lang}</td>
                <td className="px-4 py-3 text-slate-400">{[r.district, r.state].filter(Boolean).join(", ") || "—"}</td>
                <td className="px-4 py-3 text-slate-500">{new Date(r.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

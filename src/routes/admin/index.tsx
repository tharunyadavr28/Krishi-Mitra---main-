import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, MessagesSquare, Landmark, MessageSquareHeart, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

type Stats = {
  users: number;
  messages: number;
  schemes: number;
  feedback: number;
  recentQuestions: { content: string; created_at: string }[];
};

function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      // Count only unique users that have role 'farmer' or 'user' (exclude admin)
      const [rolesRes, m, s, f, q] = await Promise.all([
        supabase.from("user_roles").select("user_id" ).in("role", ["farmer", "user"]),
        supabase.from("chat_messages").select("id", { count: "exact", head: true }),
        supabase.from("schemes").select("id", { count: "exact", head: true }),
        supabase.from("feedback").select("id", { count: "exact", head: true }),
        supabase
          .from("chat_messages")
          .select("content, created_at")
          .eq("role", "user")
          .order("created_at", { ascending: false })
          .limit(10),
      ]);

      const userIds = [...new Set((rolesRes.data ?? []).map((r: any) => r.user_id))];

      setStats({
        users: userIds.length,
        messages: m.count ?? 0,
        schemes: s.count ?? 0,
        feedback: f.count ?? 0,
        recentQuestions: (q.data as any) ?? [],
      });
      setLoading(false);
    })();
  }, []);

  const cards = [
    { label: "Total Farmers", value: stats?.users ?? 0, icon: Users, color: "from-indigo-500 to-blue-500" },
    { label: "AI Messages", value: stats?.messages ?? 0, icon: MessagesSquare, color: "from-emerald-500 to-teal-500" },
    { label: "Schemes", value: stats?.schemes ?? 0, icon: Landmark, color: "from-amber-500 to-orange-500" },
    { label: "Feedback", value: stats?.feedback ?? 0, icon: MessageSquareHeart, color: "from-pink-500 to-rose-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="text-sm text-slate-400">Overview of the KrishiMitra platform.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color}`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
            <p className="mt-1 text-2xl font-bold">{loading ? "—" : value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-indigo-400" />
          <h2 className="font-semibold">Recent Farmer Questions</h2>
        </div>
        {loading ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : stats?.recentQuestions.length === 0 ? (
          <p className="text-sm text-slate-500">No questions yet.</p>
        ) : (
          <ul className="space-y-2">
            {stats?.recentQuestions.map((q, i) => (
              <li key={i} className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                <p className="text-sm text-slate-200">{q.content}</p>
                <p className="mt-1 text-xs text-slate-500">{new Date(q.created_at).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

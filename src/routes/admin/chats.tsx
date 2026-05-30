import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/chats")({
  component: AdminChats,
});

type Msg = {
  id: string;
  user_id: string;
  role: string;
  content: string;
  lang: string;
  created_at: string;
};

function AdminChats() {
  const [rows, setRows] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "user" | "assistant">("all");

  useEffect(() => {
    (async () => {
      const q = supabase.from("chat_messages").select("*").order("created_at", { ascending: false }).limit(200);
      const { data } = await q;
      setRows((data as Msg[]) ?? []);
      setLoading(false);
    })();
  }, []);

  const filtered = filter === "all" ? rows : rows.filter((r) => r.role === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Chat History</h1>
          <p className="text-sm text-slate-400">Latest 200 AI messages across all farmers</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1 text-sm">
          {(["all", "user", "assistant"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 capitalize ${filter === f ? "bg-indigo-600 text-white" : "text-slate-300"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {loading ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-500">No messages.</p>
        ) : filtered.map((m) => (
          <div key={m.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs">
              <span className={`rounded px-2 py-0.5 font-semibold uppercase ${m.role === "user" ? "bg-indigo-500/20 text-indigo-300" : "bg-emerald-500/20 text-emerald-300"}`}>
                {m.role}
              </span>
              <span className="text-slate-500">{m.lang}</span>
              <span className="ml-auto text-slate-500">{new Date(m.created_at).toLocaleString()}</span>
            </div>
            <p className="whitespace-pre-wrap text-sm text-slate-200">{m.content}</p>
            <p className="mt-2 truncate text-xs text-slate-600">user: {m.user_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

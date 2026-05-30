import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Trash2, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/feedback")({
  component: AdminFeedback,
});

type FB = { id: string; user_id: string; message: string; rating: number | null; created_at: string };

function AdminFeedback() {
  const [rows, setRows] = useState<FB[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await supabase.from("feedback").select("*").order("created_at", { ascending: false });
    setRows((data as FB[]) ?? []); setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this feedback?")) return;
    await supabase.from("feedback").delete().eq("id", id); await load();
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Feedback</h1>
        <p className="text-sm text-slate-400">{rows.length} submissions</p>
      </div>
      <div className="space-y-2">
        {loading ? <p className="text-sm text-slate-500">Loading…</p> : rows.length === 0 ? (
          <p className="text-sm text-slate-500">No feedback yet.</p>
        ) : rows.map((f) => (
          <div key={f.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                {f.rating != null && (
                  <div className="mb-1 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < f.rating! ? "fill-amber-400 text-amber-400" : "text-slate-700"}`} />
                    ))}
                  </div>
                )}
                <p className="whitespace-pre-wrap text-sm text-slate-200">{f.message}</p>
                <p className="mt-2 text-xs text-slate-500">{new Date(f.created_at).toLocaleString()} · {f.user_id}</p>
              </div>
              <button onClick={() => remove(f.id)} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

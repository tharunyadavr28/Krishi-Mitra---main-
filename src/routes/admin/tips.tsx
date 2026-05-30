import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/tips")({
  component: AdminTips,
});

type Tip = { id: string; title: string; content: string; category: string | null };

function AdminTips() {
  const [rows, setRows] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Tip | null>(null);
  const [form, setForm] = useState<Partial<Tip>>({ title: "", content: "", category: "general" });
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("tips").select("*").order("created_at", { ascending: false });
    setRows((data as Tip[]) ?? []); setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  const save = async () => {
    if (!form.title || !form.content) return;
    if (editing) await supabase.from("tips").update(form).eq("id", editing.id);
    else await supabase.from("tips").insert(form as any);
    setShowForm(false); setEditing(null); setForm({ title: "", content: "", category: "general" });
    await load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this tip?")) return;
    await supabase.from("tips").delete().eq("id", id); await load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Farming Tips</h1>
          <p className="text-sm text-slate-400">{rows.length} tips</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setForm({ title: "", content: "", category: "general" }); }}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" /> Add Tip
        </button>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
          <input placeholder="Title" value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" />
          <textarea placeholder="Content" value={form.content || ""} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={4} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" />
          <input placeholder="Category" value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm" />
          <div className="flex gap-2">
            <button onClick={save} className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"><Check className="h-4 w-4" /> {editing ? "Update" : "Create"}</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"><X className="h-4 w-4" /> Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {loading ? <p className="text-sm text-slate-500">Loading…</p> : rows.length === 0 ? (
          <p className="text-sm text-slate-500">No tips yet.</p>
        ) : rows.map((t) => (
          <div key={t.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{t.title}</h3>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-300">{t.content}</p>
                {t.category && <span className="mt-2 inline-block rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-400">{t.category}</span>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditing(t); setForm(t); setShowForm(true); }} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-white"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => remove(t.id)} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

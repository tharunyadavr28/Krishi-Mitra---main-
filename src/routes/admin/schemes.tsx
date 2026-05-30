import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/schemes")({
  component: AdminSchemes,
});

type Scheme = {
  id: string;
  title: string;
  description: string;
  link: string | null;
  category: string | null;
};

function AdminSchemes() {
  const [rows, setRows] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Scheme | null>(null);
  const [form, setForm] = useState<Partial<Scheme>>({ title: "", description: "", link: "", category: "general" });
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("schemes").select("*").order("created_at", { ascending: false });
    setRows((data as Scheme[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  const save = async () => {
    if (!form.title) return;
    if (editing) {
      await supabase.from("schemes").update(form).eq("id", editing.id);
    } else {
      await supabase.from("schemes").insert(form as any);
    }
    setShowForm(false); setEditing(null); setForm({ title: "", description: "", link: "", category: "general" });
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this scheme?")) return;
    await supabase.from("schemes").delete().eq("id", id);
    await load();
  };

  const startEdit = (s: Scheme) => { setEditing(s); setForm(s); setShowForm(true); };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Government Schemes</h1>
          <p className="text-sm text-slate-400">{rows.length} schemes</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setForm({ title: "", description: "", link: "", category: "general" }); }}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" /> Add Scheme
        </button>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
          <input
            placeholder="Title"
            value={form.title || ""}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <textarea
            placeholder="Description"
            value={form.description || ""}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Link (optional)"
              value={form.link || ""}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            />
            <input
              placeholder="Category"
              value={form.category || ""}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">
              <Check className="h-4 w-4" /> {editing ? "Update" : "Create"}
            </button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">
              <X className="h-4 w-4" /> Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {loading ? <p className="text-sm text-slate-500">Loading…</p> : rows.length === 0 ? (
          <p className="text-sm text-slate-500">No schemes yet. Add the first one.</p>
        ) : rows.map((s) => (
          <div key={s.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{s.title}</h3>
                  {s.category && <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300">{s.category}</span>}
                </div>
                <p className="mt-1 text-sm text-slate-300">{s.description}</p>
                {s.link && <a href={s.link} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-indigo-400 hover:underline">{s.link}</a>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(s)} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-white"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => remove(s.id)} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/faqs")({
  component: AdminFaqs,
});

type Faq = { id: string; question: string; answer: string; category: string | null };

function AdminFaqs() {
  const [rows, setRows] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Faq | null>(null);
  const [form, setForm] = useState<Partial<Faq>>({ question: "", answer: "", category: "general" });
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("faqs").select("*").order("created_at", { ascending: false });
    setRows((data as Faq[]) ?? []); setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  const save = async () => {
    if (!form.question || !form.answer) return;
    if (editing) await supabase.from("faqs").update(form).eq("id", editing.id);
    else await supabase.from("faqs").insert(form as any);
    setShowForm(false); setEditing(null); setForm({ question: "", answer: "", category: "general" });
    await load();
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this FAQ?")) return;
    await supabase.from("faqs").delete().eq("id", id); await load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">FAQs</h1>
          <p className="text-sm text-slate-400">{rows.length} questions</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setForm({ question: "", answer: "", category: "general" }); }}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
          <input
            placeholder="Question"
            value={form.question || ""}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <textarea
            placeholder="Answer"
            value={form.answer || ""}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
            rows={4}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <input
            placeholder="Category"
            value={form.category || ""}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <button onClick={save} className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"><Check className="h-4 w-4" /> {editing ? "Update" : "Create"}</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"><X className="h-4 w-4" /> Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {loading ? <p className="text-sm text-slate-500">Loading…</p> : rows.length === 0 ? (
          <p className="text-sm text-slate-500">No FAQs yet.</p>
        ) : rows.map((f) => (
          <div key={f.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{f.question}</h3>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-300">{f.answer}</p>
                {f.category && <span className="mt-2 inline-block rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-400">{f.category}</span>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditing(f); setForm(f); setShowForm(true); }} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-white"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => remove(f.id)} className="rounded p-2 text-slate-400 hover:bg-slate-800 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

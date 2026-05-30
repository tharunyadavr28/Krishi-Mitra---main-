import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, LogOut, Loader2, MessageSquare, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useLanguage, LANGUAGES, type LangCode } from "@/lib/language";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/profile")({
  component: ProfilePage,
});

type SavedMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

function ProfilePage() {
  const { profile, user, signOut, refreshProfile } = useAuth();
  const { setLang } = useLanguage();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [preferredLang, setPreferredLang] = useState<LangCode>("en");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name);
      setPreferredLang(profile.preferred_lang as LangCode);
      setState(profile.state ?? "");
      setDistrict(profile.district ?? "");
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    void (async () => {
      setLoadingMessages(true);
      const { data } = await supabase
        .from("chat_messages")
        .select("id, role, content, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50);
      setMessages((data as SavedMessage[]) ?? []);
      setLoadingMessages(false);
    })();
  }, [user]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaved(false);
    await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        preferred_lang: preferredLang,
        state,
        district,
      })
      .eq("id", user.id);
    setLang(preferredLang);
    await refreshProfile();
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  const clearHistory = async () => {
    if (!user) return;
    if (!confirm("Delete all your saved chat history?")) return;
    await supabase.from("chat_messages").delete().eq("user_id", user.id);
    setMessages([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 text-sm font-semibold text-foreground hover:border-destructive/50 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          My Profile
        </h1>
        <p className="mt-1 text-muted-foreground">
          +91 {profile?.phone}
        </p>

        <form
          onSubmit={handleSave}
          className="mt-6 space-y-4 rounded-3xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)] sm:p-8"
        >
          <Field label="Full name">
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-lg"
            />
          </Field>

          <Field label="Preferred language">
            <select
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value as LangCode)}
              className="input-lg"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="State">
              <input
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="input-lg"
              />
            </Field>
            <Field label="District">
              <input
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="input-lg"
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-95 disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saved ? "Saved ✓" : "Save changes"}
          </button>
        </form>

        <section className="mt-8">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold text-foreground">
              <MessageSquare className="mr-2 inline h-6 w-6" />
              Chat history
            </h2>
            {messages.length > 0 && (
              <button
                onClick={clearHistory}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-destructive hover:underline"
              >
                <Trash2 className="h-4 w-4" /> Clear
              </button>
            )}
          </div>

          {loadingMessages ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : messages.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border bg-card/50 p-6 text-center text-sm text-muted-foreground">
              No chats yet. Ask KrishiMitra a question to start saving your history.
            </p>
          ) : (
            <ul className="space-y-2">
              {messages.map((m) => (
                <li
                  key={m.id}
                  className={`rounded-2xl border border-border/60 p-4 ${
                    m.role === "user" ? "bg-primary/5" : "bg-card"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <span>{m.role === "user" ? "You" : "KrishiMitra"}</span>
                    <span>{new Date(m.created_at).toLocaleString()}</span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm text-foreground">{m.content}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-foreground">{label}</span>
      {children}
    </label>
  );
}

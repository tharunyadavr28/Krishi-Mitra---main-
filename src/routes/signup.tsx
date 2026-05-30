import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Wheat, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useLanguage, LANGUAGES, type LangCode } from "@/lib/language";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

function SignupPage() {
  const { signUp } = useAuth();
  const { lang, setLang } = useLanguage();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [preferredLang, setPreferredLang] = useState<LangCode>(lang);
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    const { error: err } = await signUp({
      fullName, phone, password, preferredLang, state, district,
    });
    setLoading(false);
    if (err) {
      setError(err.includes("registered") ? "This phone number is already registered" : err);
      return;
    }
    setLang(preferredLang);
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <span
            className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-primary-foreground shadow-[var(--shadow-glow)]"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Wheat className="h-7 w-7" strokeWidth={2.25} />
          </span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            Create your account
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Join KrishiMitra to save your chats and get personalized help.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)] sm:p-8"
        >
          <Field label="Full name">
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-lg"
              placeholder="Ravi Kumar"
            />
          </Field>

          <Field label="Mobile number">
            <div className="flex items-stretch overflow-hidden rounded-xl border border-input bg-background">
              <span className="flex items-center px-3 text-base font-semibold text-muted-foreground">
                +91
              </span>
              <input
                required
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="w-full border-0 bg-transparent px-2 py-3 text-base outline-none"
                placeholder="9876543210"
              />
            </div>
          </Field>

          <Field label="Password">
            <input
              required
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-lg"
              placeholder="At least 6 characters"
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
                placeholder="Karnataka"
              />
            </Field>
            <Field label="District">
              <input
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="input-lg"
                placeholder="Mysuru"
              />
            </Field>
          </div>

          {error && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-95 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Create account
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Log in
            </Link>
          </p>
        </form>

        <Link
          to="/"
          className="mt-4 block text-center text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          ← Back to home
        </Link>
      </div>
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

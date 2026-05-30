import { Wheat, Globe2, ChevronDown, User, LogIn, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { LANGUAGES, useLanguage, type LangCode } from "@/lib/language";
import { useAuth } from "@/lib/auth";

export function TopBar() {
  const { lang, setLang, t } = useLanguage();
  const { user, profile, isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link to="/" className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-2xl text-primary-foreground shadow-[var(--shadow-glow)] sm:h-12 sm:w-12"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Wheat className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.25} aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <h1 className="font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              KrishiMitra
            </h1>
            <p className="hidden text-xs font-medium text-muted-foreground sm:block">
              {t.tagline}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <label className="relative flex cursor-pointer items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/50 hover:shadow-md sm:px-4 sm:py-2.5 sm:text-base">
            <Globe2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <span className="sr-only">{t.selectLang}</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LangCode)}
              className="cursor-pointer appearance-none bg-transparent pr-5 font-semibold text-foreground outline-none"
              aria-label={t.selectLang}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
          </label>

          {isAdmin && (
            <Link
              to={"/admin" as any}
              className="hidden items-center gap-1.5 rounded-2xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:flex"
            >
              <ShieldCheck className="h-4 w-4" /> Admin
            </Link>
          )}
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/50 hover:shadow-md sm:px-4 sm:py-2.5"
            >
              <User className="h-5 w-5 text-primary" />
              <span className="hidden max-w-[120px] truncate sm:inline">
                {profile?.full_name?.split(" ")[0] || "Profile"}
              </span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-2xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-95 sm:px-4 sm:py-2.5"
            >
              <LogIn className="h-5 w-5" />
              <span className="hidden sm:inline">Log in</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

import { useMemo, useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Volume2,
  Square,
  Coins,
  Sprout,
  ShieldCheck,
  Landmark,
  CheckCircle2,
  UserCheck,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { SCHEMES, getSchemeContent, type SchemeType } from "@/lib/schemes";
import { speak, cancelSpeak, SPEECH_LOCALE } from "@/lib/speech";

export const Route = createFileRoute("/schemes")({
  component: SchemesPage,
});

type Filter = "all" | SchemeType;

/**
 * Color-coded tags per scheme type:
 *  - Subsidy → green
 *  - Loan    → blue
 *  - Insurance → orange
 * Uses inline tokens so it stays consistent in light & dark mode.
 */
const TYPE_META: Record<
  SchemeType,
  {
    icon: typeof Coins;
    emoji: string;
    /** Card icon tile bg/fg */
    iconBg: string;
    iconFg: string;
    /** Pill (tag) classes */
    tag: string;
    /** Left accent bar */
    accent: string;
    /** Listen button bg */
    button: string;
  }
> = {
  subsidy: {
    icon: Sprout,
    emoji: "🌾",
    iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
    iconFg: "text-emerald-700 dark:text-emerald-300",
    tag: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200 border-emerald-300/60 dark:border-emerald-500/30",
    accent: "bg-emerald-500",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
  },
  loan: {
    icon: Coins,
    emoji: "💰",
    iconBg: "bg-blue-100 dark:bg-blue-500/15",
    iconFg: "text-blue-700 dark:text-blue-300",
    tag: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-200 border-blue-300/60 dark:border-blue-500/30",
    accent: "bg-blue-500",
    button: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  insurance: {
    icon: ShieldCheck,
    emoji: "🛡️",
    iconBg: "bg-orange-100 dark:bg-orange-500/15",
    iconFg: "text-orange-700 dark:text-orange-300",
    tag: "bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-200 border-orange-300/60 dark:border-orange-500/30",
    accent: "bg-orange-500",
    button: "bg-orange-600 hover:bg-orange-700 text-white",
  },
};

function SchemesPage() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => () => cancelSpeak(), []);

  const visible = useMemo(
    () => (filter === "all" ? SCHEMES : SCHEMES.filter((s) => s.type === filter)),
    [filter],
  );

  const typeLabel = (type: SchemeType) =>
    type === "loan" ? t.typeLoan : type === "insurance" ? t.typeInsurance : t.typeSubsidy;

  const handleListen = (id: string, text: string) => {
    if (speakingId === id) {
      cancelSpeak();
      setSpeakingId(null);
      return;
    }
    cancelSpeak();
    setSpeakingId(id);
    speak(text, SPEECH_LOCALE[lang]);
    window.setTimeout(() => {
      setSpeakingId((curr) => (curr === id ? null : curr));
    }, Math.min(20000, 2500 + text.length * 70));
  };

  const filters: { id: Filter; label: string; dot?: string }[] = [
    { id: "all", label: t.filterAll },
    { id: "subsidy", label: t.filterSubsidy, dot: "bg-emerald-500" },
    { id: "loan", label: t.filterLoan, dot: "bg-blue-500" },
    { id: "insurance", label: t.filterInsurance, dot: "bg-orange-500" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/40 hover:shadow-md"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.back}
        </Link>

        <header className="mt-6 flex flex-col items-center text-center sm:mt-8">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-primary-foreground shadow-[var(--shadow-glow)]"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Landmark className="h-7 w-7" strokeWidth={2.25} aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.schemesTitle}
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
            {t.schemesIntro}
          </p>
        </header>

        <div
          className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8"
          role="tablist"
          aria-label={t.schemesTitle}
        >
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition " +
                  (active
                    ? "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-glow)]"
                    : "border-border bg-card text-foreground hover:border-primary/40 hover:shadow-sm")
                }
              >
                {f.dot && (
                  <span
                    className={`h-2 w-2 rounded-full ${f.dot}`}
                    aria-hidden="true"
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">{t.noSchemesMatch}</p>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
            {visible.map((scheme) => {
              const c = getSchemeContent(scheme, lang);
              const meta = TYPE_META[scheme.type];
              const Icon = meta.icon;
              const isSpeaking = speakingId === scheme.id;
              const speakText = `${c.name}. ${c.bullets.join(". ")}. ${t.eligibility}: ${c.eligibility}`;

              return (
                <li
                  key={scheme.id}
                  className="group relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)] sm:p-6"
                >
                  {/* Color accent bar */}
                  <span
                    className={`absolute left-0 top-0 h-full w-1.5 ${meta.accent}`}
                    aria-hidden="true"
                  />

                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${meta.iconBg} ${meta.iconFg}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-7 w-7" strokeWidth={2.25} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.tag}`}
                      >
                        <span aria-hidden="true">{meta.emoji}</span>
                        {typeLabel(scheme.type)}
                      </span>
                      <h2 className="mt-2 font-display text-lg font-bold leading-tight text-foreground sm:text-xl">
                        {c.name}
                      </h2>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {c.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85 sm:text-base"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${meta.iconFg}`}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-start gap-2 rounded-2xl bg-muted/50 px-3 py-2 text-xs text-muted-foreground sm:text-sm">
                    <UserCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-foreground/70"
                      aria-hidden="true"
                    />
                    <p>
                      <span className="font-semibold text-foreground/85">
                        {t.eligibility}:
                      </span>{" "}
                      {c.eligibility}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleListen(scheme.id, speakText)}
                      aria-pressed={isSpeaking}
                      className={
                        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition " +
                        (isSpeaking
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-muted text-foreground hover:bg-muted/80")
                      }
                    >
                      {isSpeaking ? (
                        <>
                          <Square className="h-4 w-4" aria-hidden="true" />
                          {t.stopListening}
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                          {t.listen}
                        </>
                      )}
                    </button>
                    <Link
                      to="/scheme/$id"
                      params={{ id: scheme.id }}
                      className={
                        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition " +
                        meta.button
                      }
                    >
                      {t.applyNow}
                    </Link>
                  </div>

                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}

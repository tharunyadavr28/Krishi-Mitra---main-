import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Phone, PhoneCall, Volume2, Square, Info } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { speak, cancelSpeak, SPEECH_LOCALE } from "@/lib/speech";
import type { LangCode } from "@/lib/language";

export const Route = createFileRoute("/call")({
  component: CallPage,
});

interface Helpline {
  id: string;
  /** Translation key on the Dict for the title */
  titleKey: "helplineKisan" | "helplinePmKisan" | "helplinePmKisanAlt";
  /** Display number with formatting */
  display: string;
  /** Digits-only for tel: link */
  tel: string;
}

const HELPLINES: Helpline[] = [
  {
    id: "kisan-call-center",
    titleKey: "helplineKisan",
    display: "1800-180-1551",
    tel: "18001801551",
  },
  {
    id: "pm-kisan",
    titleKey: "helplinePmKisan",
    display: "155261",
    tel: "155261",
  },
  {
    id: "pm-kisan-tollfree",
    titleKey: "helplinePmKisanAlt",
    display: "1800-115-526",
    tel: "1800115526",
  },
];

/** Speak a number digit-by-digit so TTS reads it clearly. */
function spellNumber(num: string, lang: LangCode): string {
  const digits = num.replace(/\D/g, "").split("");
  if (lang === "en") return digits.join(" ");
  // For Indian languages also use spaced digits — most TTS engines handle them well.
  return digits.join(" ");
}

function CallPage() {
  const { t, lang } = useLanguage();
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => () => cancelSpeak(), []);

  const handleListen = (id: string, title: string, num: string) => {
    if (speakingId === id) {
      cancelSpeak();
      setSpeakingId(null);
      return;
    }
    cancelSpeak();
    setSpeakingId(id);
    const text = `${title}. ${spellNumber(num, lang)}.`;
    speak(text, SPEECH_LOCALE[lang]);
    window.setTimeout(() => {
      setSpeakingId((curr) => (curr === id ? null : curr));
    }, Math.min(15000, 2500 + text.length * 80));
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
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
            <PhoneCall className="h-7 w-7" strokeWidth={2.25} aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.callTitle}
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
            {t.callIntro}
          </p>
        </header>

        <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5">
          {HELPLINES.map((h) => {
            const title = t[h.titleKey];
            const isSpeaking = speakingId === h.id;
            return (
              <li
                key={h.id}
                className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)] sm:p-6"
              >
                <span
                  className="absolute left-0 top-0 h-full w-1.5 bg-emerald-500"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      aria-hidden="true"
                    >
                      <Phone className="h-7 w-7" strokeWidth={2.25} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-lg font-bold leading-tight text-foreground sm:text-xl">
                        {title}
                      </h2>
                      <p
                        className="mt-1 select-all font-mono text-2xl font-extrabold tracking-wider text-foreground sm:text-3xl"
                        aria-label={spellNumber(h.display, lang)}
                      >
                        {h.display}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                    <a
                      href={`tel:${h.tel}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition hover:bg-emerald-700 sm:flex-initial"
                    >
                      <PhoneCall className="h-5 w-5" aria-hidden="true" />
                      {t.callButton}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleListen(h.id, title, h.display)}
                      aria-pressed={isSpeaking}
                      className={
                        "inline-flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition " +
                        (isSpeaking
                          ? "border-destructive bg-destructive text-destructive-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/40")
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
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex items-start gap-2 rounded-2xl border border-border/60 bg-muted/40 p-4 text-xs text-muted-foreground sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-foreground/70" aria-hidden="true" />
          <p>{t.callDisclaimer}</p>
        </div>
      </main>
    </div>
  );
}

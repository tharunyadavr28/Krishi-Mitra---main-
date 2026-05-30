import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, HelpCircle, Volume2, VolumeX } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { FAQS, type FaqCategory } from "@/lib/faqs";
import { cancelSpeak, isSpeechSynthesisSupported, speak, SPEECH_LOCALE } from "@/lib/speech";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Common Questions — KrishiMitra" },
      { name: "description", content: "Quick answers to common farming questions in Hindi, Kannada, Tamil, Telugu and English." },
      { property: "og:title", content: "Common Questions — KrishiMitra" },
      { property: "og:description", content: "Quick answers to common farming questions for Indian farmers." },
    ],
  }),
  component: FaqPage,
});

const CATEGORY_TONE: Record<FaqCategory, string> = {
  weather: "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-200",
  crop: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200",
  schemes: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200",
  loan: "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200",
  call: "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200",
};

function FaqPage() {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const locale = SPEECH_LOCALE[lang];
  const [speakingId, setSpeakingId] = useState<number | null>(null);

  const items = useMemo(
    () =>
      FAQS.map((f) => ({
        id: f.id,
        category: f.category,
        link: f.link,
        ...f.content[lang],
      })),
    [lang],
  );

  const handleListen = (id: number, q: string, a: string) => {
    if (!isSpeechSynthesisSupported()) return;
    if (speakingId === id) {
      cancelSpeak();
      setSpeakingId(null);
      return;
    }
    cancelSpeak();
    speak(`${q}. ${a}`, locale);
    setSpeakingId(id);
    // Best-effort reset when speech ends
    window.setTimeout(() => setSpeakingId((s) => (s === id ? null : s)), Math.max(4000, (q.length + a.length) * 70));
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.back}
        </Link>

        <section className="mt-6 text-center sm:mt-10">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.faqTitle}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-base text-muted-foreground sm:text-lg">
            {t.faqIntro}
          </p>
        </section>

        <ul className="mt-8 space-y-4">
          {items.map((item) => {
            const isSpeaking = speakingId === item.id;
            return (
              <li
                key={item.id}
                className="rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <HelpCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${CATEGORY_TONE[item.category]}`}
                    >
                      {item.category}
                    </span>
                    <h2 className="mt-2 font-display text-lg font-bold text-foreground sm:text-xl">
                      {item.question}
                    </h2>
                    <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                      {item.answer}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleListen(item.id, item.question, item.answer)}
                        className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/15"
                      >
                        {isSpeaking ? (
                          <VolumeX className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        )}
                        {isSpeaking ? t.stopListening : t.listen}
                      </button>
                      {item.link && (
                        <button
                          type="button"
                          onClick={() => navigate({ to: item.link! })}
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
                        >
                          {t.faqOpen}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}

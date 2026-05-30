import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { CloudSun, HelpCircle, Landmark, Mic, PhoneCall, Wheat, ArrowRight } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { ActionTile } from "@/components/ActionTile";
import { Hero } from "@/components/Hero";
import { useLanguage } from "@/lib/language";
import { FAQS } from "@/lib/faqs";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  // Show 3 highlighted common questions on the home page
  const highlights = useMemo(
    () => [FAQS[0], FAQS[5], FAQS[8]].map((f) => ({ id: f.id, link: f.link, ...f.content[lang] })),
    [lang],
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <Hero />

        <div className="mt-10 sm:mt-14">


          <div className="mx-auto grid max-w-md grid-cols-1 gap-4 sm:max-w-none sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            <ActionTile
              tone="voice"
              icon={Mic}
              label={t.ask}
              hint={t.askHint}
              onClick={() => navigate({ to: "/ask" })}
            />
            <ActionTile
              tone="weather"
              icon={CloudSun}
              label={t.weather}
              hint={t.weatherHint}
              onClick={() => navigate({ to: "/weather" })}
            />
            <ActionTile
              tone="crop"
              icon={Wheat}
              label={t.crop}
              hint={t.cropHint}
              onClick={() => navigate({ to: "/crop" })}
            />

            <ActionTile
              tone="scheme"
              icon={Landmark}
              label={t.schemes}
              hint={t.schemesHint}
              onClick={() => navigate({ to: "/schemes" })}
            />
            <ActionTile
              tone="call"
              icon={PhoneCall}
              label={t.call}
              hint={t.callHint}
              onClick={() => navigate({ to: "/call" })}
            />
            <ActionTile
              tone="voice"
              icon={HelpCircle}
              label={t.faq}
              hint={t.faqHint}
              onClick={() => navigate({ to: "/faq" })}
            />
          </div>
        </div>

        {/* Common Questions quick-help section */}
        <section className="mt-12 sm:mt-16">
          <div className="mb-5 flex items-end justify-between sm:mb-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t.commonQuestions}
            </h2>
            <Link
              to="/faq"
              className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex"
            >
              {t.viewAllFaqs}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {highlights.map((h) => (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => navigate({ to: h.link ?? "/faq" })}
                  className="group flex w-full items-start gap-3 rounded-2xl border border-border/60 bg-card p-4 text-left shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <HelpCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-base font-semibold text-foreground group-hover:text-primary">
                      {h.question}
                    </span>
                    <span className="mt-1 block truncate text-sm text-muted-foreground">
                      {h.answer}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Link
            to="/faq"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline sm:hidden"
          >
            {t.viewAllFaqs}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </main>

      <footer className="mt-10 border-t border-border/60 bg-card/40 py-5 text-center text-xs text-muted-foreground sm:text-sm">
        © {new Date().getFullYear()} KrishiMitra · {t.footer}
      </footer>
    </div>
  );
}

import farmerHero from "@/assets/farmer-hero.png";
import { useLanguage } from "@/lib/language";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-border/60 shadow-[var(--shadow-card)]"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--gradient-primary)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--accent-warm)" }}
      />

      <div className="relative grid grid-cols-1 items-center gap-6 px-6 py-8 sm:grid-cols-[1.4fr_1fr] sm:gap-8 sm:px-10 sm:py-12">
        <div className="text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-3 py-1 text-xs font-semibold text-primary backdrop-blur sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-accent-warm" />
            {t.tagline}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            KrishiMitra <span className="inline-block">🌾</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground sm:mx-0 sm:text-lg">
            {t.heroSubtitle}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-foreground/70 sm:mx-0 sm:text-base">
            {t.greeting} — {t.prompt}
          </p>
        </div>

        <div className="relative mx-auto w-44 sm:w-full sm:max-w-xs">
          <div
            className="absolute inset-0 rounded-full opacity-60 blur-2xl"
            style={{ background: "var(--gradient-primary)" }}
            aria-hidden="true"
          />
          <img
            src={farmerHero}
            alt="Friendly farmer illustration"
            width={896}
            height={896}
            className="relative w-full drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}

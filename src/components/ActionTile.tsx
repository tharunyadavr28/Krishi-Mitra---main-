import type { LucideIcon } from "lucide-react";

type Tone = "voice" | "weather" | "crop" | "scheme" | "call";

const TONE_CLASSES: Record<Tone, string> = {
  voice: "bg-tile-voice text-tile-voice-foreground",
  weather: "bg-tile-weather text-tile-weather-foreground",
  crop: "bg-tile-crop text-tile-crop-foreground",
  scheme: "bg-tile-scheme text-tile-scheme-foreground",
  call: "bg-tile-call text-tile-call-foreground",
};

interface ActionTileProps {
  icon: LucideIcon;
  label: string;
  hint?: string;
  tone: Tone;
  onClick?: () => void;
}

export function ActionTile({ icon: Icon, label, hint, tone, onClick }: ActionTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ boxShadow: "var(--shadow-card)" }}
      className="group relative flex w-full items-center gap-5 overflow-hidden rounded-3xl border border-border/60 bg-card p-5 text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-primary/30 hover:[box-shadow:var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] active:duration-100 sm:flex-col sm:items-center sm:justify-center sm:gap-5 sm:p-8 sm:text-center"
    >
      {/* Subtle hover gradient sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 rounded-t-3xl bg-gradient-to-r from-primary to-[var(--primary-glow)] transition-transform duration-300 group-hover:scale-x-100"
      />

      <span
        className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24 ${TONE_CLASSES[tone]}`}
      >
        <Icon className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={2.25} aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="font-display text-xl font-bold leading-tight text-foreground sm:text-2xl">
          {label}
        </span>
        {hint && (
          <span className="mt-1 truncate text-sm font-medium text-muted-foreground sm:text-base">
            {hint}
          </span>
        )}
      </span>
    </button>
  );
}

import { useEffect, useState, useCallback } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CloudSun,
  CloudRain,
  Sun,
  Cloud,
  Snowflake,
  Thermometer,
  Droplets,
  Wind,
  Volume2,
  RotateCw,
  MapPin,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { getWeather, type WeatherData, type WeatherCondition } from "@/lib/weather.functions";
import { speak, cancelSpeak } from "@/lib/speech";
import { SPEECH_LOCALE } from "@/lib/speech";

export const Route = createFileRoute("/weather")({
  component: WeatherPage,
});

const ICONS: Record<WeatherCondition, typeof CloudSun> = {
  rain: CloudRain,
  hot: Sun,
  cold: Snowflake,
  cloudy: Cloud,
  clear: Sun,
};

const EMOJI: Record<WeatherCondition, string> = {
  rain: "🌧️",
  hot: "☀️",
  cold: "❄️",
  cloudy: "☁️",
  clear: "☀️",
};

type Status = "idle" | "locating" | "loading" | "ready" | "error";

function WeatherPage() {
  const { t, lang } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [data, setData] = useState<WeatherData | null>(null);

  const adviceFor = useCallback(
    (c: WeatherCondition) => {
      switch (c) {
        case "rain":
          return t.adviceRain;
        case "hot":
          return t.adviceHot;
        case "cold":
          return t.adviceCold;
        case "cloudy":
          return t.adviceCloudy;
        case "clear":
          return t.adviceClear;
      }
    },
    [t],
  );

  const fetchForCoords = useCallback(async (lat: number, lon: number) => {
    setStatus("loading");
    console.log("[weather-ui] fetching for coords", { lat, lon });
    try {
      const w = await getWeather({ data: { lat, lon } });
      console.log("[weather-ui] received", w);
      setData(w);
      setStatus("ready");
    } catch (err) {
      console.error("[weather-ui] getWeather failed, using local fallback", err);
      // Never break the UI — show a clear sample-data fallback locally.
      setData({
        tempC: 28,
        feelsLikeC: 30,
        humidity: 60,
        windKph: 10,
        condition: "cloudy",
        description: "Sample data",
        location: "Your area",
        isMock: true,
      });
      setStatus("ready");
      setErrorMsg(t.weatherFailed);
    }
  }, [t.weatherFailed]);

  const start = useCallback(() => {
    setErrorMsg("");
    setData(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setErrorMsg(t.locationUnavailable);
      setStatus("error");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void fetchForCoords(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        console.error("Geolocation error", err);
        setErrorMsg(err.code === err.PERMISSION_DENIED ? t.locationDenied : t.locationUnavailable);
        setStatus("error");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 },
    );
  }, [fetchForCoords, t.locationDenied, t.locationUnavailable]);

  // Auto-start on mount
  useEffect(() => {
    start();
    return () => cancelSpeak();
  }, [start]);

  const handleSpeak = () => {
    if (!data) return;
    const text = `${data.description}. ${Math.round(data.tempC)} degrees. ${adviceFor(data.condition)}`;
    speak(text, SPEECH_LOCALE[lang]);
  };

  const Icon = data ? ICONS[data.condition] : CloudSun;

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

        <header className="mt-6 text-center sm:mt-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.weatherTitle}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
            {t.weatherIntro}
          </p>
        </header>

        <section
          className="mt-6 rounded-3xl border border-border/60 bg-card p-6 shadow-[var(--shadow-card)] sm:mt-8 sm:p-8"
          aria-live="polite"
        >
          {(status === "locating" || status === "loading") && (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-muted border-t-primary" />
              <p className="text-base font-semibold text-foreground">
                {status === "locating" ? t.detectingLocation : t.fetchingWeather}
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-4 py-6 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-3xl">
                ⚠️
              </span>
              <p className="text-base font-semibold text-foreground">{errorMsg}</p>
              <button
                type="button"
                onClick={start}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-95"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                {t.retry}
              </button>
            </div>
          )}

          {status === "ready" && data && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-20 w-20 items-center justify-center rounded-3xl text-5xl"
                    style={{ background: "var(--gradient-hero)" }}
                    aria-hidden="true"
                  >
                    {EMOJI[data.condition]}
                  </span>
                  <div>
                    <p className="font-display text-5xl font-extrabold leading-none text-foreground sm:text-6xl">
                      {Math.round(data.tempC)}°<span className="text-2xl">C</span>
                    </p>
                    <p className="mt-1 text-base font-semibold capitalize text-muted-foreground">
                      {data.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {data.location}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <Stat icon={Thermometer} label={t.feelsLike} value={`${data.feelsLikeC}°`} />
                <Stat icon={Droplets} label={t.humidity} value={`${data.humidity}%`} />
                <Stat icon={Wind} label={t.wind} value={`${data.windKph} km/h`} />
              </div>

              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold text-foreground">{t.advice}</h2>
                </div>
                <p className="text-base leading-relaxed text-foreground sm:text-lg">
                  {adviceFor(data.condition)}
                </p>
                <button
                  type="button"
                  onClick={handleSpeak}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  {t.speakAdvice}
                </button>
              </div>

              {data.isMock && (
                <p className="text-center text-xs text-muted-foreground">{t.usingSampleData}</p>
              )}

              <button
                type="button"
                onClick={start}
                className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/40"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                {t.retry}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Thermometer;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl border border-border/60 bg-background/60 p-3 text-center">
      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span className="font-display text-lg font-bold text-foreground">{value}</span>
    </div>
  );
}

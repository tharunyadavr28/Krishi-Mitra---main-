import { createServerFn } from "@tanstack/react-start";

export type WeatherCondition = "rain" | "hot" | "cold" | "cloudy" | "clear";

export interface WeatherData {
  tempC: number;
  feelsLikeC: number;
  humidity: number;
  windKph: number;
  condition: WeatherCondition;
  description: string;
  location: string;
  isMock: boolean;
}

function classify(tempC: number, weatherId: number): WeatherCondition {
  // OpenWeather condition IDs: 2xx thunder, 3xx drizzle, 5xx rain, 6xx snow, 7xx atmos, 800 clear, 80x clouds
  if (weatherId >= 200 && weatherId < 600) return "rain";
  if (weatherId >= 600 && weatherId < 700) return "cold";
  if (weatherId >= 801 && weatherId <= 804) return "cloudy";
  if (tempC >= 33) return "hot";
  if (tempC <= 12) return "cold";
  if (weatherId === 800) return "clear";
  return "cloudy";
}

function mockWeather(lat: number, lon: number): WeatherData {
  // Deterministic-ish mock based on coords + hour so it feels alive
  const hour = new Date().getHours();
  const seed = Math.abs(Math.sin(lat + lon + hour)) ;
  const tempC = Math.round(22 + seed * 14); // 22–36
  const conditions: WeatherCondition[] = ["clear", "cloudy", "rain", "hot"];
  const condition = tempC >= 33 ? "hot" : conditions[Math.floor(seed * conditions.length) % conditions.length];
  const descMap: Record<WeatherCondition, string> = {
    rain: "Light rain",
    hot: "Hot and sunny",
    cold: "Cool",
    cloudy: "Cloudy",
    clear: "Clear sky",
  };
  return {
    tempC,
    feelsLikeC: tempC + (condition === "hot" ? 3 : 0),
    humidity: Math.round(45 + seed * 40),
    windKph: Math.round(6 + seed * 18),
    condition,
    description: descMap[condition],
    location: "Your area",
    isMock: true,
  };
}

export const getWeather = createServerFn({ method: "POST" })
  .inputValidator((input: { lat: number; lon: number }) => {
    if (
      typeof input?.lat !== "number" ||
      typeof input?.lon !== "number" ||
      input.lat < -90 ||
      input.lat > 90 ||
      input.lon < -180 ||
      input.lon > 180
    ) {
      throw new Error("Invalid coordinates");
    }
    return { lat: input.lat, lon: input.lon };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    console.log("[weather] request", {
      lat: data.lat,
      lon: data.lon,
      hasApiKey: Boolean(apiKey),
    });

    if (!apiKey) {
      console.warn("[weather] OPENWEATHER_API_KEY missing — returning mock data");
      return mockWeather(data.lat, data.lon);
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${data.lat}&lon=${data.lon}&units=metric&appid=${apiKey}`;

    try {
      const res = await fetch(url);
      if (!res.ok) {
        const body = await res.text();
        console.error("[weather] OpenWeather API error", {
          status: res.status,
          statusText: res.statusText,
          body,
        });
        // Common case: 401 = invalid/inactive key. Fall back to mock so UI keeps working.
        return mockWeather(data.lat, data.lon);
      }
      const json = (await res.json()) as {
        main: { temp: number; feels_like: number; humidity: number };
        wind: { speed: number };
        weather: { id: number; description: string }[];
        name?: string;
      };
      console.log("[weather] OpenWeather response", {
        name: json.name,
        temp: json.main?.temp,
        weather: json.weather?.[0],
      });
      const w = json.weather?.[0];
      const tempC = Math.round(json.main.temp);
      return {
        tempC,
        feelsLikeC: Math.round(json.main.feels_like),
        humidity: Math.round(json.main.humidity),
        windKph: Math.round(json.wind.speed * 3.6),
        condition: classify(tempC, w?.id ?? 800),
        description: w?.description ?? "—",
        location: json.name ?? "Your area",
        isMock: false,
      } satisfies WeatherData;
    } catch (err) {
      console.error("[weather] fetch failed", err);
      return mockWeather(data.lat, data.lon);
    }
  });

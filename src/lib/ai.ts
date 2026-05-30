// Client-side Gemini API integration for KrishiMitra
// Works in any environment (localhost, Vercel, Netlify) with VITE_GEMINI_API_KEY in .env

export type ChatMessage = { role: "user" | "assistant"; content: string };

const LANG_NAMES: Record<string, string> = {
  en: "English",
  hi: "Hindi",
  kn: "Kannada",
  ta: "Tamil",
  te: "Telugu",
};

const GEMINI_MODEL = "gemini-2.5-flash";

function getApiKey(): string {
  const key = (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_GEMINI_API_KEY;
  if (!key) {
    throw new Error(
      "VITE_GEMINI_API_KEY is missing. Add it to your .env file (e.g. VITE_GEMINI_API_KEY=your_key_here) and restart the dev server.",
    );
  }
  return key;
}

function buildSystemPrompt(lang: string): string {
  const langName = LANG_NAMES[lang] ?? "English";
  return `You are KrishiMitra, a friendly multilingual AI assistant for Indian farmers.
- Answer ANY question about: crops, soil, fertilizers, pesticides, irrigation, weather, plant diseases, livestock, government schemes (PM-KISAN, PMFBY, KCC, PMKSY, Soil Health Card, PMEGP, NABARD), loans, subsidies, and smart farming.
- Reply ONLY in ${langName}. Use simple, farmer-friendly language.
- Keep answers concise (3-6 short sentences). Use bullet points sparingly when listing steps.
- If a question is unrelated to farming/agriculture, gently steer back to farming topics.
- Mention units (kg, acre, litre, °C) clearly. Avoid jargon.`;
}

type GeminiContent = {
  role: "user" | "model";
  parts: { text: string }[];
};

export async function chatWithAi(params: {
  messages: ChatMessage[];
  lang: string;
}): Promise<{ reply: string }> {
  const apiKey = getApiKey();
  const system = buildSystemPrompt(params.lang);

  const contents: GeminiContent[] = params.messages.slice(-12).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
    apiKey,
  )}`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { role: "system", parts: [{ text: system }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      }),
    });
  } catch (err) {
    console.error("[KrishiMitra] Network error calling Gemini:", err);
    throw new Error("Network error: unable to reach Gemini. Check your internet connection.");
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("[KrishiMitra] Gemini API error:", res.status, text);
    if (res.status === 400) throw new Error("Invalid request to Gemini. Please check your API key.");
    if (res.status === 401 || res.status === 403)
      throw new Error("Invalid or unauthorized Gemini API key. Get a key at https://aistudio.google.com/apikey");
    if (res.status === 429) throw new Error("Rate limit reached. Please try again in a moment.");
    throw new Error(`Gemini request failed [${res.status}].`);
  }

  const json = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
    promptFeedback?: { blockReason?: string };
  };
  console.log("[KrishiMitra] Gemini response:", json);

  if (json.promptFeedback?.blockReason) {
    throw new Error(`Request blocked: ${json.promptFeedback.blockReason}`);
  }

  const reply = json.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("")
    .trim();

  if (!reply) {
    const reason = json.candidates?.[0]?.finishReason;
    if (reason === "MAX_TOKENS")
      throw new Error("Answer was too long. Please ask a shorter question.");
    throw new Error("Empty response from Gemini.");
  }
  return { reply };
}

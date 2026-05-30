import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Mic, MicOff, Send, Volume2, RotateCcw } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { useAuth } from "@/lib/auth";
import { FAQS } from "@/lib/faqs";
import { chatWithAi, type ChatMessage } from "@/lib/ai";
import { supabase } from "@/integrations/supabase/client";
import {
  cancelSpeak,
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speak,
  SPEECH_LOCALE,
  type SpeechRecognitionLike,
} from "@/lib/speech";

export const Route = createFileRoute("/ask")({
  component: AskPage,
});

type Status = "idle" | "listening" | "thinking" | "error";

function AskPage() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const locale = SPEECH_LOCALE[lang];

  

  const [status, setStatus] = useState<Status>("idle");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const voiceSupported = useMemo(
    () => isSpeechRecognitionSupported(),
    [],
  );

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        /* ignore */
      }
      cancelSpeak();
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const speakReply = (text: string) => {
    if (!isSpeechSynthesisSupported()) return;
    speak(text, locale);
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || status === "thinking") return;

    cancelSpeak();
    setErrorMsg("");
    const userMsg: ChatMessage = { role: "user", content: trimmed };
    const nextHistory: ChatMessage[] = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setStatus("thinking");

    // Persist user message (best-effort, only if logged in)
    if (user) {
      void supabase.from("chat_messages").insert({
        user_id: user.id, role: "user", content: trimmed, lang,
      });
    }

    try {
      const result = await chatWithAi({ messages: nextHistory, lang });
      const reply = result.reply;
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setStatus("idle");
      setTimeout(() => speakReply(reply), 120);

      if (user) {
        void supabase.from("chat_messages").insert({
          user_id: user.id, role: "assistant", content: reply, lang,
        });
      }
    } catch (err) {
      console.error("[KrishiMitra] chat error", err);
      const msg = err instanceof Error ? err.message : t.aiError;
      setErrorMsg(msg);
      setStatus("error");
    }
  };

  const startListening = () => {
    if (!voiceSupported) {
      setErrorMsg(t.unsupported);
      setStatus("error");
      return;
    }
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setErrorMsg(t.unsupported);
      setStatus("error");
      return;
    }
    cancelSpeak();
    setErrorMsg("");

    const recognition = new Ctor();
    recognitionRef.current = recognition;
    recognition.lang = locale;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setStatus("listening");

    recognition.onresult = (event) => {
      const text = event.results[0]?.[0]?.transcript?.trim() ?? "";
      if (!text) {
        setErrorMsg(t.noSpeech);
        setStatus("error");
        return;
      }
      void sendMessage(text);
    };

    recognition.onerror = (event) => {
      const err = event.error;
      if (err === "not-allowed" || err === "service-not-allowed" || err === "audio-capture") {
        setErrorMsg(t.micDenied);
      } else if (err === "no-speech") {
        setErrorMsg(t.noSpeech);
      } else {
        setErrorMsg(t.tryAgain);
      }
      setStatus("error");
    };

    recognition.onend = () => {
      setStatus((prev) => (prev === "listening" ? "idle" : prev));
    };

    try {
      recognition.start();
    } catch {
      setErrorMsg(t.tryAgain);
      setStatus("error");
    }
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleSuggestion = (q: string) => {
    void sendMessage(q);
  };

  const resetChat = () => {
    cancelSpeak();
    setMessages([]);
    setErrorMsg("");
    setStatus("idle");
  };

  const suggestions = useMemo(
    () => FAQS.slice(0, 5).map((f) => ({ id: f.id, question: f.content[lang].question })),
    [lang],
  );

  const isListening = status === "listening";
  const isThinking = status === "thinking";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.back}
          </Link>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={resetChat}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <RotateCcw className="h-4 w-4" />
              {t.newChat}
            </button>
          )}
        </div>

        <section className="mt-5 text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.voiceTitle}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-base text-muted-foreground">
            {t.voiceIntro}
          </p>
        </section>

        {/* Chat area */}
        <div
          ref={scrollRef}
          className="mt-6 flex-1 space-y-3 overflow-y-auto rounded-3xl border border-border/60 bg-card/40 p-4 shadow-inner sm:p-5"
          style={{ minHeight: "320px", maxHeight: "55vh" }}
        >
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
              <button
                type="button"
                onClick={isListening ? stopListening : startListening}
                disabled={isThinking}
                aria-label={isListening ? t.stop : t.tapMic}
                className="relative flex h-28 w-28 items-center justify-center rounded-full text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
                style={{ background: "var(--gradient-primary)" }}
              >
                {isListening && (
                  <span className="pointer-events-none absolute inset-0 rounded-full bg-primary/40 motion-safe:animate-ping" />
                )}
                {isListening ? <MicOff className="relative h-12 w-12" /> : <Mic className="relative h-12 w-12" />}
              </button>
              <p className="text-sm font-semibold text-muted-foreground">
                {isListening ? t.listening : t.tapMic}
              </p>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={
                  m.role === "user"
                    ? "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground shadow-md"
                    : "max-w-[85%] rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 text-foreground shadow-sm"
                }
              >
                <p className="whitespace-pre-wrap text-sm leading-relaxed sm:text-base">
                  {m.content}
                </p>
                {m.role === "assistant" && (
                  <button
                    type="button"
                    onClick={() => speakReply(m.content)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> {t.listen}
                  </button>
                )}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 text-sm text-muted-foreground shadow-sm">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                  <span className="ml-1">{t.thinking}</span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Error */}
        {status === "error" && errorMsg && (
          <div className="mt-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-3 text-center text-sm font-semibold text-destructive">
            {errorMsg}
          </div>
        )}

        {/* Suggestions */}
        {messages.length === 0 && (
          <div className="mt-4">
            <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.suggestedQuestions}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSuggestion(s.question)}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:text-primary sm:text-sm"
                >
                  {s.question}
                </button>
              ))}
            </div>
            <div className="mt-2 text-center">
              <Link to="/faq" className="text-xs font-semibold text-primary hover:underline">
                {t.viewAllFaqs} →
              </Link>
            </div>
          </div>
        )}

        {/* Input bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex items-center gap-2 rounded-full border border-border bg-card p-2 shadow-md"
        >
          <button
            type="button"
            onClick={isListening ? stopListening : startListening}
            disabled={isThinking || !voiceSupported}
            aria-label={isListening ? t.stop : t.tapMic}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow transition hover:scale-105 disabled:opacity-50"
            style={{ background: "var(--gradient-primary)" }}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.typeQuestion}
            disabled={isThinking}
            className="flex-1 bg-transparent px-2 text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={!input.trim() || isThinking}
            aria-label={t.send}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow transition hover:opacity-90 disabled:opacity-40"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </main>
    </div>
  );
}

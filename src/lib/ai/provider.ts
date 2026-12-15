// Small provider abstraction so the AI vendor is one env var, not a rewrite.
// No SDKs: both providers are plain REST calls.

export type AiRole = "system" | "user" | "assistant";
export type AiMessage = { role: AiRole; content: string };

export type AiProvider = {
  name: "gemini" | "openai";
  complete: (messages: AiMessage[]) => Promise<string>;
};

type GeminiPayload = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
  error?: { message?: string };
};

export function extractGeminiText(payload: GeminiPayload): string {
  return (
    payload.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("") ?? ""
  );
}

type OpenAiPayload = {
  choices?: { message?: { content?: string } }[];
  error?: { message?: string };
};

export function extractOpenAiText(payload: OpenAiPayload): string {
  return payload.choices?.[0]?.message?.content ?? "";
}

export function buildGeminiBody(messages: AiMessage[]) {
  const system = messages
    .filter((message) => message.role === "system")
    .map((message) => message.content)
    .join("\n\n");

  const contents = messages
    .filter((message) => message.role !== "system")
    .map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));

  return {
    ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
    contents,
    generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
  };
}

async function geminiComplete(messages: AiMessage[]): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not set.");
  const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildGeminiBody(messages)),
    },
  );

  const payload = (await response.json()) as GeminiPayload;
  if (!response.ok) {
    throw new Error(payload.error?.message ?? `Gemini error ${response.status}`);
  }
  const text = extractGeminiText(payload);
  if (!text) throw new Error("Gemini returned no text.");
  return text;
}

async function openAiComplete(messages: AiMessage[]): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is not set.");
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({ model, messages, temperature: 0.4 }),
  });

  const payload = (await response.json()) as OpenAiPayload;
  if (!response.ok) {
    throw new Error(payload.error?.message ?? `OpenAI error ${response.status}`);
  }
  const text = extractOpenAiText(payload);
  if (!text) throw new Error("OpenAI returned no text.");
  return text;
}

/** Gemini first (free tier), OpenAI as the paid alternative. */
export function getAiProvider(): AiProvider | null {
  if (process.env.GEMINI_API_KEY) {
    return { name: "gemini", complete: geminiComplete };
  }
  if (process.env.OPENAI_API_KEY) {
    return { name: "openai", complete: openAiComplete };
  }
  return null;
}

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildGeminiBody,
  extractGeminiText,
  extractOpenAiText,
  getAiProvider,
} from "./provider.ts";

test("extracts Gemini text from all parts", () => {
  assert.equal(
    extractGeminiText({ candidates: [{ content: { parts: [{ text: "Hello " }, { text: "world" }] } }] }),
    "Hello world",
  );
  assert.equal(extractGeminiText({}), "");
});

test("extracts OpenAI text", () => {
  assert.equal(extractOpenAiText({ choices: [{ message: { content: "Hi" } }] }), "Hi");
  assert.equal(extractOpenAiText({}), "");
});

test("maps messages to the Gemini shape", () => {
  const body = buildGeminiBody([
    { role: "system", content: "Be terse." },
    { role: "user", content: "Summarize this." },
    { role: "assistant", content: "Sure." },
    { role: "user", content: "Go." },
  ]);
  assert.equal(body.systemInstruction?.parts[0]?.text, "Be terse.");
  assert.deepEqual(
    body.contents.map((c) => c.role),
    ["user", "model", "user"],
  );
  assert.equal(body.generationConfig.maxOutputTokens, 1024);
});

test("omits the system instruction when there is none", () => {
  const body = buildGeminiBody([{ role: "user", content: "Hi" }]);
  assert.equal("systemInstruction" in body, false);
});

test("returns no provider without a key", () => {
  const saved = { gemini: process.env.GEMINI_API_KEY, openai: process.env.OPENAI_API_KEY };
  delete process.env.GEMINI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    assert.equal(getAiProvider(), null);
  } finally {
    if (saved.gemini) process.env.GEMINI_API_KEY = saved.gemini;
    if (saved.openai) process.env.OPENAI_API_KEY = saved.openai;
  }
});

test("prefers Gemini when both keys exist", () => {
  const saved = { gemini: process.env.GEMINI_API_KEY, openai: process.env.OPENAI_API_KEY };
  process.env.GEMINI_API_KEY = "test-gemini";
  process.env.OPENAI_API_KEY = "test-openai";
  try {
    assert.equal(getAiProvider()?.name, "gemini");
  } finally {
    if (saved.gemini) process.env.GEMINI_API_KEY = saved.gemini;
    else delete process.env.GEMINI_API_KEY;
    if (saved.openai) process.env.OPENAI_API_KEY = saved.openai;
    else delete process.env.OPENAI_API_KEY;
  }
});

// Cloudflare Worker: a tiny, safe proxy between the website widget and the Claude API.
// The API key lives ONLY here (as a secret), never in the browser or in the GitHub repo.

import { KNOWLEDGE, SYSTEM_PROMPT } from "./knowledge.js";

const MODEL = "claude-haiku-5-5"; // fast + cheap. Change to "claude-sonnet-5-5" for smarter answers.
const MAX_TOKENS = 800; // Bangla needs more tokens per word
const MAX_HISTORY = 10; // last N messages sent to the model
const MAX_CHARS = 800; // per visitor message
const RATE_LIMIT = 20; // requests per IP per minute (best effort, per Worker instance)

const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

function reply(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

function cleanMessages(raw) {
  if (!Array.isArray(raw)) return [];
  let msgs = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS).trim() }))
    .filter((m) => m.content)
    .slice(-MAX_HISTORY);
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  return msgs;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const originOk = allowed.includes(origin);
    const cors = originOk
      ? {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          Vary: "Origin",
        }
      : {};

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply({ error: "Use POST" }, 405, cors);
    if (!originOk) return reply({ error: "Origin not allowed" }, 403, cors);
    if (!env.ANTHROPIC_API_KEY) return reply({ error: "Server is not configured" }, 500, cors);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (rateLimited(ip)) return reply({ error: "Too many messages. Please wait a minute." }, 429, cors);

    let payload;
    try {
      payload = await request.json();
    } catch {
      return reply({ error: "Bad JSON" }, 400, cors);
    }
    const messages = cleanMessages(payload && payload.messages);
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return reply({ error: "No question found" }, 400, cors);
    }

    let upstream;
    try {
      upstream = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: env.MODEL || MODEL,
          max_tokens: MAX_TOKENS,
          // cache_control lets Anthropic cache this big, unchanging prompt, so repeat questions are cheaper and faster
          system: [{ type: "text", text: SYSTEM_PROMPT + KNOWLEDGE, cache_control: { type: "ephemeral" } }],
          messages,
        }),
      });
    } catch {
      return reply({ error: "Could not reach the AI service" }, 502, cors);
    }

    if (!upstream.ok) {
      console.log("Anthropic error", upstream.status, await upstream.text());
      return reply({ error: "The assistant is busy right now. Please try again." }, 502, cors);
    }

    const data = await upstream.json();
    const text = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
    return reply({ reply: text || "Sorry, I could not answer that." }, 200, cors);
  },
};

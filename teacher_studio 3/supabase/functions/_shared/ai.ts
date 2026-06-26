// ──────────────────────────────────────────────────────────────────────────
// Shared utilities for all Teacher Studio edge functions.
// Deno runtime (Supabase Edge Functions).
// ──────────────────────────────────────────────────────────────────────────

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

/**
 * Calls the Google Gemini API with a system + user prompt and returns the
 * raw assistant text. Uses gemini-2.0-flash for speed and a generous free tier.
 *
 * Set GEMINI_API_KEY in your Supabase project secrets (Settings → Edge Functions
 * → Secrets). Get a free key at https://aistudio.google.com → "Get API key".
 * The key stays server-side and is never exposed to the browser.
 *
 * To use a different provider (OpenAI, Anthropic, OpenRouter), swap the fetch
 * block below — the rest of the app is provider-agnostic.
 */
export async function callAI(
  systemPrompt: string,
  userPrompt: string,
  opts: { temperature?: number; maxTokens?: number } = {},
): Promise<string> {
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it in Supabase → Edge Functions → Secrets. " +
      "Get a free key at https://aistudio.google.com.",
    );
  }

  const { temperature = 0.6, maxTokens = 8000 } = opts;
  const model = "gemini-2.0-flash";

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      // Gemini takes the system prompt separately from the user turn.
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
        // Ask Gemini to return raw JSON so parsing is reliable.
        responseMimeType: "application/json",
      },
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Gemini API error ${resp.status}: ${errText}`);
  }

  const data = await resp.json();
  const content: string =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  if (!content) {
    // Surface a blocked-prompt or empty-candidate case clearly.
    const reason = data?.candidates?.[0]?.finishReason ?? "unknown";
    throw new Error(`Gemini returned empty content (finishReason: ${reason}).`);
  }
  return content;
}

/**
 * Robustly extracts a JSON object from a model response.
 * Strips markdown fences, finds the outermost { } block, and parses.
 * Throws a clear error if no valid JSON can be recovered.
 */
export function parseJsonObject<T = unknown>(raw: string): T {
  let s = raw.trim();

  // Strip ```json ... ``` or ``` ... ``` fences
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  // Find the outermost object braces
  const first = s.indexOf("{");
  const last = s.lastIndexOf("}");
  if (first === -1 || last === -1 || last <= first) {
    throw new Error("No JSON object found in AI response.");
  }
  s = s.slice(first, last + 1);

  try {
    return JSON.parse(s) as T;
  } catch (_e) {
    // Last-ditch: remove trailing commas which models sometimes emit
    const cleaned = s.replace(/,(\s*[}\]])/g, "$1");
    return JSON.parse(cleaned) as T;
  }
}

/** Standard JSON response with CORS headers. */
export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

/** Standard error response. */
export function errorResponse(message: string, status = 500): Response {
  return jsonResponse({ error: message }, status);
}

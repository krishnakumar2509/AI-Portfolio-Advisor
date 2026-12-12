// Centralized Cloudflare Workers AI integration. No other AI provider is used.
const env = (name) => (process.env[name] || "").trim();

const DEFAULT_MODEL = "@cf/zai-org/glm-4.7-flash";

function getAIConfig() {
  const accountId = env("CF_ACCOUNT_ID");
  const apiToken = env("CF_API_TOKEN");

  if (!accountId || !apiToken) return null;

  return {
    provider: "Cloudflare Workers AI",
    model: env("CF_MODEL") || DEFAULT_MODEL,
  };
}

async function callCloudflare(model, prompt) {
  const accountId = env("CF_ACCOUNT_ID");
  const apiToken = env("CF_API_TOKEN");

  if (!accountId || !apiToken) {
    const error = new Error(
      "Cloudflare is not configured. Set CF_ACCOUNT_ID and CF_API_TOKEN in server/.env."
    );
    error.code = "AI_NOT_CONFIGURED";
    throw error;
  }

  const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/v1/chat/completions`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90000);

  let response;
  let data;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful technical career advisor. Follow the user's requested output format exactly. When JSON is requested, return valid JSON only.",
          },
          { role: "user", content: prompt },
        ],
        max_completion_tokens: 4096,
        temperature: 0.4,
        response_format: { type: "json_object" },
        chat_template_kwargs: { enable_thinking: false },
      }),
      signal: controller.signal,
    });

    data = await response.json().catch(() => null);
  } catch (error) {
    if (error.name === "AbortError") {
      const timeoutError = new Error("Cloudflare Workers AI request timed out.");
      timeoutError.code = "AI_TIMEOUT";
      throw timeoutError;
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const detail =
      data?.errors?.[0]?.message ||
      data?.error?.message ||
      data?.message ||
      response.statusText ||
      "Cloudflare Workers AI request failed";
    const error = new Error(detail);
    error.status = response.status;
    throw error;
  }

  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    const error = new Error("Cloudflare returned an empty or unexpected response.");
    error.code = "AI_EMPTY_RESPONSE";
    throw error;
  }

  return content;
}

function parseJsonResponse(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty response from Cloudflare Workers AI.");
  }

  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    const match = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (!match) {
      const parseError = new Error("Cloudflare returned invalid JSON.");
      parseError.code = "AI_INVALID_JSON";
      throw parseError;
    }
    try {
      return JSON.parse(match[0]);
    } catch {
      const parseError = new Error("Cloudflare returned invalid JSON.");
      parseError.code = "AI_INVALID_JSON";
      throw parseError;
    }
  }
}

async function generateJson(prompt) {
  const config = getAIConfig();
  if (!config) {
    const error = new Error(
      "AI is not configured. Add CF_ACCOUNT_ID and CF_API_TOKEN to server/.env."
    );
    error.code = "AI_NOT_CONFIGURED";
    throw error;
  }

  const text = await callCloudflare(config.model, prompt);
  return parseJsonResponse(text);
}

function classifyAIError(error, fallbackMessage) {
  const message = error?.message || "";
  const status = error?.status;

  if (error?.code === "AI_NOT_CONFIGURED") {
    return {
      statusCode: 503,
      message:
        "Cloudflare Workers AI is not configured. Add CF_ACCOUNT_ID and CF_API_TOKEN to server/.env and restart the server.",
    };
  }
  if (status === 401 || status === 403) {
    return {
      statusCode: 503,
      message:
        "Cloudflare rejected the credentials or permissions. Check CF_ACCOUNT_ID and ensure CF_API_TOKEN has permission to use Workers AI.",
    };
  }
  if (status === 429) {
    return {
      statusCode: 429,
      message:
        "Cloudflare Workers AI rate limit or usage limit reached. Please wait and try again.",
    };
  }
  if (status === 404 || status === 400) {
    return {
      statusCode: 502,
      message:
        "Cloudflare could not process the selected model or request. Check CF_MODEL and the Workers AI model availability.",
    };
  }
  if (status >= 500) {
    return {
      statusCode: 502,
      message:
        "Cloudflare Workers AI is temporarily unavailable. Please try again shortly.",
    };
  }
  if (
    error?.code === "AI_TIMEOUT" ||
    error?.name === "TimeoutError" ||
    error?.name === "AbortError" ||
    /fetch failed|ENOTFOUND|ECONNREFUSED/.test(message)
  ) {
    return {
      statusCode: 502,
      message:
        "Unable to reach Cloudflare Workers AI. Check the server network connection and try again.",
    };
  }
  if (error?.code === "AI_INVALID_JSON" || error?.code === "AI_EMPTY_RESPONSE") {
    return {
      statusCode: 502,
      message:
        "Cloudflare returned an unexpected response. Please try again.",
    };
  }

  return { statusCode: 500, message: fallbackMessage };
}

module.exports = { getAIConfig, generateJson, classifyAIError };

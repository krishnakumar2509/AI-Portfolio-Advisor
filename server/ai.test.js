const test = require("node:test");
const assert = require("node:assert/strict");
const { getAIConfig, generateJson, classifyAIError } = require("./ai");

const originalFetch = global.fetch;
const originalEnv = {
  CF_ACCOUNT_ID: process.env.CF_ACCOUNT_ID,
  CF_API_TOKEN: process.env.CF_API_TOKEN,
  CF_MODEL: process.env.CF_MODEL,
};

function restoreEnv() {
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

test.afterEach(() => {
  global.fetch = originalFetch;
  restoreEnv();
});

test("Cloudflare is the only configured AI provider", () => {
  delete process.env.CF_ACCOUNT_ID;
  delete process.env.CF_API_TOKEN;
  assert.equal(getAIConfig(), null);
});

test("uses the Cloudflare GLM model and parses a JSON completion", async () => {
  process.env.CF_ACCOUNT_ID = "test-account";
  process.env.CF_API_TOKEN = "test-token";
  delete process.env.CF_MODEL;

  let capturedUrl;
  let capturedOptions;
  global.fetch = async (url, options) => {
    capturedUrl = url;
    capturedOptions = options;
    return {
      ok: true,
      status: 200,
      json: async () => ({
        choices: [{ message: { content: '{"reply":"Cloudflare works"}' } }],
      }),
    };
  };

  assert.deepEqual(getAIConfig(), {
    provider: "Cloudflare Workers AI",
    model: "@cf/zai-org/glm-4.7-flash",
  });
  const result = await generateJson("Return JSON with a reply field.");

  assert.deepEqual(result, { reply: "Cloudflare works" });
  assert.match(capturedUrl, /\/ai\/v1\/chat\/completions$/);
  assert.equal(capturedOptions.headers.Authorization, "Bearer test-token");
  const requestBody = JSON.parse(capturedOptions.body);
  assert.equal(requestBody.model, "@cf/zai-org/glm-4.7-flash");
  assert.deepEqual(requestBody.response_format, { type: "json_object" });
});

test("returns a useful configuration error when credentials are missing", async () => {
  delete process.env.CF_ACCOUNT_ID;
  delete process.env.CF_API_TOKEN;
  await assert.rejects(generateJson("test"), { code: "AI_NOT_CONFIGURED" });
});

test("classifies Cloudflare rate limits", () => {
  assert.deepEqual(
    classifyAIError({ status: 429 }, "fallback"),
    {
      statusCode: 429,
      message:
        "Cloudflare Workers AI rate limit or usage limit reached. Please wait and try again.",
    }
  );
});

import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import { askPortfolio } from "../lib/portfolio-chat.ts";

const originalUrl = process.env.NEXT_PUBLIC_DJANGO_API_URL;

beforeEach(() => {
  delete process.env.NEXT_PUBLIC_DJANGO_API_URL;
});

afterEach(() => {
  mock.restoreAll();
  if (originalUrl === undefined) delete process.env.NEXT_PUBLIC_DJANGO_API_URL;
  else process.env.NEXT_PUBLIC_DJANGO_API_URL = originalUrl;
});

test("missing API URL uses the deployed backend and sends conversation history", async () => {
  const fetch = mock.method(globalThis, "fetch", async () => Response.json({ answer: " My projects. " }));
  const history = Array.from({ length: 8 }, (_, index) => ({ role: "user", content: String(index) }));
  assert.equal(await askPortfolio("What did you build?", history), "My projects.");
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://my-portfolio-k9q5.onrender.com/api/ask_portfolio/");
  assert.equal(options.method, "POST");
  assert.equal(options.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(options.body), { question: "What did you build?", history: history.slice(-6) });
  assert.ok(options.signal instanceof AbortSignal);
});

test("configured API URL handles whitespace and trailing slashes", async () => {
  process.env.NEXT_PUBLIC_DJANGO_API_URL = " http://localhost:8000/// ";
  const fetch = mock.method(globalThis, "fetch", async () => Response.json({ answer: "Ready" }));
  await askPortfolio("Hi");
  assert.equal(fetch.mock.calls[0].arguments[0], "http://localhost:8000/api/ask_portfolio/");
});

test("rate limits explain when to retry", async () => {
  mock.method(globalThis, "fetch", async () => Response.json({ error: "private error" }, { status: 429 }));
  await assert.rejects(askPortfolio("Hi"), /busy.*wait a moment/i);
});

test("server timeouts explain that the request can be retried", async () => {
  mock.method(globalThis, "fetch", async () => new Response(null, { status: 504 }));
  await assert.rejects(askPortfolio("Hi"), /too long.*try again/i);
});

test("provider errors are not exposed to visitors", async () => {
  mock.method(globalThis, "fetch", async () => Response.json({ error: "private error" }, { status: 503 }));
  await assert.rejects(askPortfolio("Hi"), error => /temporarily unavailable/.test(error.message) && !error.message.includes("private"));
});

test("Render startup HTML gets a useful message", async () => {
  mock.method(globalThis, "fetch", async () => new Response("<html>Starting</html>"));
  await assert.rejects(askPortfolio("Hi"), /still be starting/i);
});

test("empty, malformed, or error answers are rejected", async () => {
  for (const body of [null, {}, { answer: 42 }, { answer: " " }, { answer: "Hi", error: "Failed" }]) {
    const fetch = mock.method(globalThis, "fetch", async () => Response.json(body));
    await assert.rejects(askPortfolio("Hi"), /could not answer/i);
    fetch.mock.restore();
  }
});

test("network errors remain recoverable", async () => {
  mock.method(globalThis, "fetch", async () => { throw new TypeError("Failed to fetch"); });
  await assert.rejects(askPortfolio("Hi"), /could not reach.*try again/i);
});

test("browser timeouts remain recoverable", async () => {
  mock.method(globalThis, "fetch", async () => { throw new DOMException("Expired", "TimeoutError"); });
  await assert.rejects(askPortfolio("Hi"), /longer than expected.*try again/i);
});

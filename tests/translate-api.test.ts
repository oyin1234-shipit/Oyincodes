import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { GET } from "@/app/api/status/route";
import { POST } from "@/app/api/translate/route";
import { parseTranslateRequest } from "@/lib/translate-validation";

const originalKey = process.env.GEMINI_API_KEY;

beforeEach(() => {
  delete process.env.GEMINI_API_KEY;
});

afterEach(() => {
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
});

function post(body: unknown): Promise<Response> {
  return POST(
    new Request("http://localhost:3000/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

describe("translation request validation", () => {
  it("accepts valid source, target, text, context flags and an optional situation", () => {
    const result = parseTranslateRequest({
      source: "auto",
      target: "en",
      text: "  Bawo ni  ",
      includeContext: true,
      situation: "  Checking on a relative who has been ill.  ",
    });
    assert.deepEqual(result, {
      ok: true,
      value: {
        source: "auto",
        target: "en",
        text: "Bawo ni",
        includeContext: true,
        situation: "Checking on a relative who has been ill.",
      },
    });
  });

  it("rejects invalid languages, identical pairs, empty or oversized text and bad flags", () => {
    assert.equal(parseTranslateRequest(null).ok, false);
    assert.equal(
      parseTranslateRequest({ source: "zz", target: "en", text: "hi" }).ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({ source: "yo", target: "zz", text: "hi" }).ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({ source: "yo", target: "yo", text: "hi" }).ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({ source: "yo", target: "en", text: "   " }).ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({ source: "yo", target: "en", text: "a".repeat(2001) })
        .ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({
        source: "yo",
        target: "en",
        text: "hi",
        includeContext: "yes",
      }).ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({
        source: "yo",
        target: "en",
        text: "hi",
        situation: 42,
      }).ok,
      false,
    );
    assert.equal(
      parseTranslateRequest({
        source: "yo",
        target: "en",
        text: "hi",
        situation: "x".repeat(201),
      }).ok,
      false,
    );
  });
});

describe("translation server routes", () => {
  it("reports configuration state without exposing credentials", async () => {
    const unavailable = await GET();
    assert.equal(unavailable.status, 200);
    assert.deepEqual(await unavailable.json(), { translation: { available: false } });

    process.env.GEMINI_API_KEY = "test-key-not-real";
    const available = await GET();
    const body = await available.text();
    assert.doesNotMatch(body, /test-key-not-real/);
    assert.deepEqual(JSON.parse(body), { translation: { available: true } });
  });

  it("returns 400 for invalid JSON and invalid payloads", async () => {
    const badJson = await POST(
      new Request("http://localhost:3000/api/translate", {
        method: "POST",
        body: "{not json",
      }),
    );
    assert.equal(badJson.status, 400);
    assert.equal((await post({ source: "yo", target: "yo", text: "hi" })).status, 400);
  });

  it("returns 503 rather than fabricated output when no server key is set", async () => {
    const response = await post({ source: "yo", target: "en", text: "Bawo ni" });
    assert.equal(response.status, 503);
    const data = (await response.json()) as { error?: string };
    assert.match(data.error ?? "", /not configured/i);
  });
});

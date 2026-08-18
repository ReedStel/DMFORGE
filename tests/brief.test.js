import assert from "node:assert/strict";
import test from "node:test";

import { validateBrief } from "../lib/brief.js";

test("normalizes a valid brief", () => {
  const result = validateBrief({
    offer: "  accessible   landing pages ",
    audience: " independent studios ",
    tone: "warm",
  });

  assert.deepEqual(result, {
    ok: true,
    value: {
      offer: "accessible landing pages",
      audience: "independent studios",
      tone: "warm",
    },
  });
});

test("rejects missing fields", () => {
  const result = validateBrief({ offer: "", audience: "studios", tone: "warm" });
  assert.equal(result.ok, false);
});

test("rejects unsupported tones", () => {
  const result = validateBrief({
    offer: "landing pages",
    audience: "studios",
    tone: "aggressive",
  });
  assert.deepEqual(result, {
    ok: false,
    error: "Choose one of the available tones.",
  });
});

test("rejects oversized input", () => {
  const result = validateBrief({
    offer: "x".repeat(241),
    audience: "studios",
    tone: "direct",
  });
  assert.equal(result.ok, false);
  assert.match(result.error, /240 characters/);
});

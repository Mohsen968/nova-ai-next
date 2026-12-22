import test from "node:test";
import assert from "node:assert/strict";
import { validateMessage, extractText } from "../src/index.js";

test("validateMessage trims valid text", () => {
  assert.deepEqual(validateMessage("  hello  "), { ok: true, content: "hello" });
});
test("validateMessage rejects empty, non-string and oversized input", () => {
  assert.equal(validateMessage("  ").ok, false);
  assert.equal(validateMessage(42).ok, false);
  assert.equal(validateMessage("x".repeat(6001)).ok, false);
});
test("extractText supports Workers AI and chat-completions shapes", () => {
  assert.equal(extractText({ response: "hello" }), "hello");
  assert.equal(extractText({ choices: [{ message: { content: "world" } }] }), "world");
  assert.equal(extractText({ result: { response: "nested" } }), "nested");
  assert.equal(extractText({}), "");
});
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAT_HISTORY_KEY, readHistory, writeHistory, type ChatMessage } from "./chat-history";

test("one conversation returns from browser storage with its question and answer", () => {
  const messages: ChatMessage[] = [
    { role: "user", content: "Where did Suman study?" },
    { role: "assistant", content: "Mid-West University." },
  ];
  let saved: string | null = null;
  writeHistory(messages, { setItem(key, value) { assert.equal(key, CHAT_HISTORY_KEY); saved = value; } });
  assert.deepEqual(readHistory(saved), messages);
  assert.equal(readHistory(null), null);
});

test("storage retains the most recent 40 messages", () => {
  const messages: ChatMessage[] = Array.from({ length: 45 }, (_, i) => ({ role: "user", content: String(i) }));
  let saved: string | null = null;
  writeHistory(messages, { setItem(_key, value) { saved = value; } });
  assert.deepEqual(readHistory(saved), messages.slice(5));
});

test("invalid records and unavailable storage do not break chat", () => {
  assert.equal(readHistory("broken"), null);
  assert.equal(readHistory('[{"role":"system","content":"bad"}]'), null);
  assert.equal(readHistory('[{"role":"user","content":5}]'), null);
  assert.doesNotThrow(() => writeHistory([], { setItem() { throw new Error("Storage disabled"); } }));
});
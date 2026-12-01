import { test } from "node:test";
import assert from "node:assert/strict";
import { answerChat } from "./chat.server";
import { UNAVAILABLE_REPLY } from "./chat-schema";

const question = { messages: [{ role: "user" as const, content: "hello" }] };

test("a host without the AI key gets its answer from the Lovable site", async () => {
  delete process.env.LOVABLE_API_KEY;
  const calls: string[] = [];
  globalThis.fetch = (async (url: string) => {
    calls.push(url);
    return Response.json({ reply: "Hi from Lovable" });
  }) as typeof fetch;
  assert.deepEqual(await answerChat(question, true), { reply: "Hi from Lovable" });
  assert.deepEqual(calls, ["https://sumankc.lovable.app/api/public/chat"]);
});

test("the public relay route never relays onward when it has no key", async () => {
  delete process.env.LOVABLE_API_KEY;
  let called = false;
  globalThis.fetch = (async () => { called = true; return Response.json({}); }) as typeof fetch;
  assert.deepEqual(await answerChat(question, false), { reply: UNAVAILABLE_REPLY });
  assert.equal(called, false);
});

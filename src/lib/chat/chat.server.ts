import { RATE_LIMIT_REPLY, UNAVAILABLE_REPLY, type ChatInput } from "./chat-schema";

// Lovable-hosted copy of the site; it always has the AI key.
const RELAY_URL = "https://sumankc.lovable.app/api/public/chat";

/** Answers with the AI Gateway when this host has a key; otherwise asks the Lovable-hosted site. */
export async function answerChat(data: ChatInput, allowRelay: boolean): Promise<{ reply: string }> {
  if (process.env.LOVABLE_API_KEY) return askGateway(data);
  if (!allowRelay) return { reply: UNAVAILABLE_REPLY };
  try {
    const res = await fetch(RELAY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      console.error("chat relay failed", res.status, await res.text());
      return { reply: UNAVAILABLE_REPLY };
    }
    const body = (await res.json()) as { reply?: unknown };
    return { reply: typeof body.reply === "string" && body.reply ? body.reply : UNAVAILABLE_REPLY };
  } catch (e) {
    console.error("chat relay error", e);
    return { reply: UNAVAILABLE_REPLY };
  }
}

async function askGateway(data: ChatInput): Promise<{ reply: string }> {
  const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
  const { content } = await import("@/lib/translations");
  const facts = JSON.stringify(content.en);
  const instructions = `You are the website assistant on the personal portfolio of Er. Suman Khadka (www.suman-khadka.com.np). Answer visitors' questions about Suman and his website using ONLY the facts below. If something is not in the facts, say you don't know and suggest contacting him at er.sumankhadka@gmail.com or +977 9818486399. Never invent qualifications, numbers or claims. Reply in the visitor's language (English or Nepali), briefly and politely, using markdown when helpful.\n\nWEBSITE FACTS (JSON):\n${facts}`;
  try {
    const res = await generateResponse({
      model: "openai/gpt-6.1-sol",
      instructions,
      input: data.messages.map((m) => ({ role: m.role, content: m.content })),
    });
    const text = res.output
      .flatMap((o) => (o.type === "message" ? o.content : []))
      .map((c) => (c.type === "output_text" ? c.text : ""))
      .join("");
    return { reply: text || "Sorry, I couldn't answer that." };
  } catch (e) {
    console.error("chat error", e);
    if (e instanceof GatewayError && e.httpStatus === 429) return { reply: RATE_LIMIT_REPLY };
    return { reply: UNAVAILABLE_REPLY };
  }
}

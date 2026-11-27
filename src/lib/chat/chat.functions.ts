import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(30),
});

export const askAboutSuman = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }) => {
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
      if (e instanceof GatewayError && e.httpStatus === 429)
        return { reply: "Too many questions right now — please try again in a moment." };
      return { reply: "Sorry, the assistant is unavailable right now. Please use the contact form." };
    }
  });

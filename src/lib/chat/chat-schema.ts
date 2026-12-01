import { z } from "zod";

export const chatInput = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(30),
});

export type ChatInput = z.infer<typeof chatInput>;

export const UNAVAILABLE_REPLY = "Sorry, the assistant is unavailable right now. Please use the contact form.";
export const RATE_LIMIT_REPLY = "Too many questions right now — please try again in a moment.";

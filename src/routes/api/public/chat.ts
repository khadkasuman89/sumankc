import { createFileRoute } from "@tanstack/react-router";
import { chatInput } from "@/lib/chat/chat-schema";

// Used by copies of the site hosted elsewhere (e.g. Vercel) that have no AI key.
// Public by design: it answers only from the public website text.
export const Route = createFileRoute("/api/public/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = chatInput.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
        const { answerChat } = await import("@/lib/chat/chat.server");
        return Response.json(await answerChat(parsed.data, false));
      },
    },
  },
});

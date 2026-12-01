import { createServerFn } from "@tanstack/react-start";
import { chatInput } from "./chat-schema";

export const askAboutSuman = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => chatInput.parse(d))
  .handler(async ({ data }) => {
    const { answerChat } = await import("./chat.server");
    return answerChat(data, true);
  });

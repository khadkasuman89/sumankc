export type ChatMessage = { role: "user" | "assistant"; content: string };

export const CHAT_HISTORY_KEY = "suman-site-chat-v1";

export function readHistory(raw: string | null): ChatMessage[] | null {
  try {
    const value: unknown = JSON.parse(raw ?? "null");
    if (!Array.isArray(value) || !value.length) return null;
    const valid = value.every(
      (message: unknown) =>
        typeof message === "object" &&
        message !== null &&
        "role" in message &&
        (message.role === "user" || message.role === "assistant") &&
        "content" in message &&
        typeof message.content === "string",
    );
    return valid ? value.slice(-40) : null;
  } catch {
    return null;
  }
}

export function writeHistory(messages: ChatMessage[], storage: Pick<Storage, "setItem">): void {
  try {
    storage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages.slice(-40)));
  } catch {
    // Chat remains usable when browser storage is unavailable or full.
  }
}
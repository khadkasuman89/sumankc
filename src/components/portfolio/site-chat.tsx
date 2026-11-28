import { useEffect, useRef, useState } from "react";
import { HardHat, RotateCcw, Send, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { askAboutSuman } from "@/lib/chat/chat.functions";
import { Button } from "@/components/ui/button";
import { CHAT_HISTORY_KEY, readHistory, writeHistory, type ChatMessage } from "@/lib/chat/chat-history";

type Msg = ChatMessage;
const greeting: Msg = {
  role: "assistant",
  content: "Namaste! Ask me anything about Er. Suman Khadka — his work, education, research or how to contact him.",
};

const FAILURE_REPLIES = new Set([
  "Sorry, something went wrong. Please try again.",
  "Sorry, the assistant is unavailable right now. Please use the contact form.",
  "Too many questions right now — please try again in a moment.",
]);

function loadMessages(): Msg[] {
  if (typeof window === "undefined") return [greeting];
  try {
    return readHistory(window.localStorage.getItem(CHAT_HISTORY_KEY)) ?? [greeting];
  } catch {
    return [greeting];
  }
}

function saveMessages(messages: Msg[]): void {
  try {
    writeHistory(messages, window.localStorage);
  } catch {
    // Some browsers deny access to localStorage entirely.
  }
}

export function SiteChat() {
  const [open, setOpen] = useState(false);
  // The closed chat renders identically during SSR and hydration.
  const [msgs, setMsgs] = useState<Msg[]>(loadMessages);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
    if (open && !busy) inputRef.current?.focus();
  }, [msgs, open, busy]);

  const ask = async (next: Msg[]) => {
    setMsgs(() => { saveMessages(next); return next; });
    setBusy(true);
    try {
      const history = next.filter((m) => !(m.role === "assistant" && m.content === greeting.content));
      const { reply } = await askAboutSuman({ data: { messages: history.slice(-20) } });
      setMsgs((m) => {
        const updated: Msg[] = [...m, { role: "assistant", content: reply }];
        saveMessages(updated);
        return updated;
      });
    } catch {
      setMsgs((m) => {
        const updated: Msg[] = [...m, { role: "assistant", content: "Sorry, something went wrong. Please try again." }];
        saveMessages(updated);
        return updated;
      });
    } finally {
      setBusy(false);
    }
  };

  const send = async () => {
    const q = text.trim();
    if (!q || busy) return;
    setText("");
    await ask([...msgs, { role: "user" as const, content: q }]);
  };

  const failed = FAILURE_REPLIES.has(msgs[msgs.length - 1]?.content ?? "");
  const retry = () => {
    if (busy || !failed) return;
    void ask(msgs.slice(0, -1));
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Ask about Suman"}
        className="fixed bottom-5 left-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant transition-transform hover:scale-110"
      >
        {open ? <X className="h-6 w-6" /> : <HardHat className="h-6 w-6" />}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Ask about Suman"
          className="fixed bottom-20 left-3 right-3 z-50 flex h-[70vh] max-h-[560px] flex-col border border-border bg-card shadow-elegant sm:left-5 sm:right-auto sm:w-96"
        >
          <div className="flex items-center gap-3 border-b border-border p-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
              <HardHat className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">Ask about Suman</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">AI assistant · EN / नेपाली</div>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="shrink-0"
              aria-label="New chat"
              title="New chat"
              disabled={busy}
              onClick={() => {
                try { window.localStorage.removeItem(CHAT_HISTORY_KEY); } catch { /* Storage may be disabled. */ }
                setMsgs([greeting]);
                setText("");
                inputRef.current?.focus();
              }}
            >
              <RotateCcw />
            </Button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="ml-auto w-fit max-w-[85%] rounded-lg bg-primary px-3 py-2 text-primary-foreground">
                  {m.content}
                </div>
              ) : (
                <div key={i} className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              ),
            )}
            {failed && !busy && (
              <Button type="button" variant="outline" size="sm" onClick={retry}>
                <RotateCcw /> Try again
              </Button>
            )}
            {busy && <div className="animate-pulse text-muted-foreground">Typing…</div>}
            <div ref={endRef} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
            className="flex items-end gap-2 border-t border-border p-2"
          >
            <textarea
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
              rows={1}
              maxLength={2000}
              placeholder="Type your question…"
              aria-label="Your question"
              className="max-h-28 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              disabled={busy || !text.trim()}
              aria-label="Send"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

# Keep the chatbot conversation in the visitor's browser

Visitors get one chat that stays saved in their own browser, so it is still there when they reload or come back on the same device. They can also start over.

## What changes
1. When the chat opens, it loads the visitor's saved conversation from their browser. If nothing is saved, it shows the greeting.
2. Every new question and answer is saved straight away.
3. A small "New chat" button in the chat header clears the saved conversation and shows the greeting again.
4. Nothing is stored on a server. Each visitor sees only their own chat.

## Technical details
- File: `src/components/portfolio/site-chat.tsx` only.
- localStorage key `suman-site-chat-v1` holds a `Msg[]`. Read it inside the `useState` initializer behind a `typeof window !== "undefined"` guard. Validate the shape and fall back to `[greeting]`. Cap storage at the last 40 messages.
- Write to localStorage inside each `setMsgs` update. No persisting effect.
- Reset button: removes the key and sets `[greeting]`.
- Server function unchanged; it still receives the last 20 turns.
- Check: Playwright asks a question, reloads, reopens the chat and sees the answer; then clicks New chat and sees only the greeting.

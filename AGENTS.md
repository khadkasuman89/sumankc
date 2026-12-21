# Project conventions

- Resolve Lovable asset pointer URLs against the public Lovable asset-serving origin before rendering them; relative `/__l5e/` paths are unavailable on external hosts.- Site chatbot answers only from the English site text in translations; hosts without LOVABLE_API_KEY (Vercel) relay questions to the Lovable-published /api/public/chat, so that route must stay published and must never relay onward (prevents loops).
- Keep chat-history validation and bounded browser storage in the client-safe chat-history helper so malformed or unavailable storage cannot break the chatbot.
- Keep the Tools page conversions browser-local, using the calendar library's data and a phonetic transliteration engine; this avoids keys or hosting-specific services on external deployments.

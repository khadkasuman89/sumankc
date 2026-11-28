# Project conventions

- Resolve Lovable asset pointer URLs against the public Lovable asset-serving origin before rendering them; relative `/__l5e/` paths are unavailable on external hosts.- Site chatbot answers only from the English site text in translations; it needs LOVABLE_API_KEY in the host's environment (Vercel too).
- Keep chat-history validation and bounded browser storage in the client-safe chat-history helper so malformed or unavailable storage cannot break the chatbot.

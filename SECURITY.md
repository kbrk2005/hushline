# Security notes

Hushline is local-first: entries remain in browser local storage and it sends no analytics or user data. Content security policy blocks remote scripts, frames, forms, and connections. Input is escaped before rendering and length-limited. Production hosting should use HTTPS.

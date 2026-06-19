# node-fastify

Minimal **Fastify** server.

- `server.js` calls `app.listen({ port, host: "0.0.0.0" })`.
- `start` script: `node server.js`.

## Expected on deploy
**Fastify, `app.listen` → ✅ port regex + start.** Entry/`start` resolves and the
port regex catches the listen port. (`host: "0.0.0.0"` is set so it's reachable.)

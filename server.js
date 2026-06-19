const Fastify = require("fastify");

const app = Fastify();
app.get("/", async () => "node-fastify");

const port = process.env.PORT || 3000;
// host 0.0.0.0 so the container is reachable from outside.
app.listen({ port, host: "0.0.0.0" });

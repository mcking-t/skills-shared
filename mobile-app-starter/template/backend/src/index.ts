import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { sampleRouter } from "./routes/sample";

// User context set by auth middleware. Wire this to Better Auth when you add sign-in.
type Variables = {
  user: { id: string; name: string; email: string } | null;
  session: { id: string } | null;
};

// strict:false so trailing slashes ("/api/foo/") match the mounted route.
// Strict mode 404s those and silently breaks reads while writes still work.
const app = new Hono<{ Variables: Variables }>({ strict: false });

// CORS: allow only your own origins. Add your deployed web origin here later.
const allowed = [
  /^http:\/\/localhost(:\d+)?$/,
  /^http:\/\/127\.0\.0\.1(:\d+)?$/,
];

app.use(
  "*",
  cors({
    origin: (origin) =>
      origin && allowed.some((re) => re.test(origin)) ? origin : null,
    credentials: true,
  })
);

app.use("*", logger());

// Health check for uptime probes / smoke tests.
app.get("/health", (c) => c.json({ status: "ok" }));

// Feature routers mount under /api/<feature>. Add one file per feature.
app.route("/api/sample", sampleRouter);

const port = Number(process.env.PORT) || 3000;
console.log(`Backend listening on 0.0.0.0:${port}`);

export default {
  port,
  hostname: "0.0.0.0",
  fetch: app.fetch,
};

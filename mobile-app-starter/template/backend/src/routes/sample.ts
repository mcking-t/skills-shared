import { Hono } from "hono";
import { z } from "zod";

// Example feature router. Copy this file to add a new /api/<feature>.
export const sampleRouter = new Hono();

// GET /api/sample/  -> list
sampleRouter.get("/", (c) => {
  return c.json({ items: [{ id: "1", label: "hello from the backend" }] });
});

const CreateBody = z.object({ label: z.string().min(1) });

// POST /api/sample/  -> create (validated with zod)
sampleRouter.post("/", async (c) => {
  const parsed = CreateBody.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success) {
    return c.json({ error: "Invalid body" }, 400);
  }
  return c.json({ id: crypto.randomUUID(), label: parsed.data.label }, 201);
});

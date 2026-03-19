import { Router } from "express";
import { db } from "@workspace/db";
import { partnersTable } from "@workspace/db/schema";
import { eq, asc } from "drizzle-orm";

const router = Router();

router.get("/partners", async (_req, res) => {
  const partners = await db.select().from(partnersTable).orderBy(asc(partnersTable.sortOrder), asc(partnersTable.id));
  res.json(partners);
});

router.post("/partners", async (req, res) => {
  const { name, logo, sortOrder } = req.body;
  const [partner] = await db.insert(partnersTable).values({
    name,
    logo: logo || null,
    sortOrder: sortOrder || 0,
  }).returning();
  res.status(201).json(partner);
});

router.put("/partners/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, logo, sortOrder } = req.body;
  const [partner] = await db.update(partnersTable)
    .set({ name, logo, sortOrder })
    .where(eq(partnersTable.id, id))
    .returning();
  if (!partner) return res.status(404).json({ error: "Partner not found" });
  res.json(partner);
});

router.delete("/partners/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(partnersTable).where(eq(partnersTable.id, id));
  res.json({ success: true });
});

export default router;

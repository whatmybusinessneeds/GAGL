import { Router } from "express";
import { db } from "@workspace/db";
import { clientProjectsTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";

const router = Router();

router.get("/client-projects", async (_req, res) => {
  const projects = await db.select().from(clientProjectsTable).orderBy(asc(clientProjectsTable.sortOrder), desc(clientProjectsTable.createdAt));
  res.json(projects);
});

router.get("/client-projects/:slug", async (req, res) => {
  const [project] = await db.select().from(clientProjectsTable).where(eq(clientProjectsTable.slug, req.params.slug));
  if (!project) return res.status(404).json({ error: "Client project not found" });
  res.json(project);
});

router.post("/client-projects", async (req, res) => {
  const { client, title, slug, date, status, category, description, coverImage, sortOrder } = req.body;
  const [project] = await db.insert(clientProjectsTable).values({
    client,
    title,
    slug: slug || `${client}-${title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    date,
    status: status || "Completed",
    category: category || "Drilling & Well Services",
    description: description || null,
    coverImage: coverImage || null,
    sortOrder: sortOrder || 0,
  }).returning();
  res.status(201).json(project);
});

router.put("/client-projects/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { client, title, slug, date, status, category, description, coverImage, sortOrder } = req.body;
  const [project] = await db.update(clientProjectsTable)
    .set({ client, title, slug, date, status, category, description, coverImage, sortOrder, updatedAt: new Date() })
    .where(eq(clientProjectsTable.id, id))
    .returning();
  if (!project) return res.status(404).json({ error: "Client project not found" });
  res.json(project);
});

router.delete("/client-projects/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(clientProjectsTable).where(eq(clientProjectsTable.id, id));
  res.json({ success: true });
});

export default router;

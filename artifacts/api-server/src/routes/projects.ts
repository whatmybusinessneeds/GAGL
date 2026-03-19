import { Router } from "express";
import { db } from "@workspace/db";
import { projectsTable, projectMediaTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";

const router = Router();

router.get("/projects", async (_req, res) => {
  const projects = await db.select().from(projectsTable).orderBy(asc(projectsTable.sortOrder), desc(projectsTable.createdAt));
  res.json(projects);
});

router.get("/projects/:slug", async (req, res) => {
  const [project] = await db.select().from(projectsTable).where(eq(projectsTable.slug, req.params.slug));
  if (!project) return res.status(404).json({ error: "Project not found" });

  const media = await db.select().from(projectMediaTable)
    .where(eq(projectMediaTable.projectId, project.id))
    .orderBy(asc(projectMediaTable.sortOrder));

  res.json({ ...project, media });
});

router.post("/projects", async (req, res) => {
  const { title, slug, category, description, coverImage, featured, sortOrder } = req.body;
  const [project] = await db.insert(projectsTable).values({
    title,
    slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    category,
    description,
    coverImage: coverImage || null,
    featured: featured || false,
    sortOrder: sortOrder || 0,
  }).returning();
  res.status(201).json(project);
});

router.put("/projects/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, slug, category, description, coverImage, featured, sortOrder } = req.body;
  const [project] = await db.update(projectsTable)
    .set({ title, slug, category, description, coverImage, featured, sortOrder, updatedAt: new Date() })
    .where(eq(projectsTable.id, id))
    .returning();
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});

router.delete("/projects/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(projectsTable).where(eq(projectsTable.id, id));
  res.json({ success: true });
});

router.get("/projects/:id/media", async (req, res) => {
  const id = parseInt(req.params.id);
  const media = await db.select().from(projectMediaTable)
    .where(eq(projectMediaTable.projectId, id))
    .orderBy(asc(projectMediaTable.sortOrder));
  res.json(media);
});

router.post("/projects/:id/media", async (req, res) => {
  const projectId = parseInt(req.params.id);
  const { type, url, caption, sortOrder } = req.body;
  const [media] = await db.insert(projectMediaTable).values({
    projectId,
    type,
    url,
    caption: caption || null,
    sortOrder: sortOrder || 0,
  }).returning();
  res.status(201).json(media);
});

router.delete("/media/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(projectMediaTable).where(eq(projectMediaTable.id, id));
  res.json({ success: true });
});

export default router;

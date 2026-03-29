import { Router } from "express";
import { db } from "@workspace/db";
import { jobOpeningsTable, jobApplicationsTable, generalApplicationsTable } from "@workspace/db/schema";
import { eq, desc, asc } from "drizzle-orm";

const router = Router();

router.get("/jobs", async (_req, res) => {
  const jobs = await db.select().from(jobOpeningsTable).orderBy(asc(jobOpeningsTable.sortOrder), desc(jobOpeningsTable.createdAt));
  res.json(jobs);
});

router.get("/jobs/active", async (_req, res) => {
  const jobs = await db.select().from(jobOpeningsTable).where(eq(jobOpeningsTable.active, true)).orderBy(asc(jobOpeningsTable.sortOrder), desc(jobOpeningsTable.createdAt));
  res.json(jobs);
});

router.get("/jobs/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [job] = await db.select().from(jobOpeningsTable).where(eq(jobOpeningsTable.id, id));
  if (!job) return res.status(404).json({ error: "Job not found" });
  res.json(job);
});

router.post("/jobs", async (req, res) => {
  const { title, location, department, type, description, requirements, active, sortOrder } = req.body;
  if (!title || !location || !department) return res.status(400).json({ error: "Title, location, and department are required" });
  const [job] = await db.insert(jobOpeningsTable).values({
    title, location, department,
    type: type || "Full-Time",
    description: description || null,
    requirements: requirements || null,
    active: active !== false,
    sortOrder: sortOrder || 0,
  }).returning();
  res.json(job);
});

router.put("/jobs/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, location, department, type, description, requirements, active, sortOrder } = req.body;
  const [job] = await db.update(jobOpeningsTable).set({
    title, location, department, type, description, requirements, active, sortOrder,
    updatedAt: new Date(),
  }).where(eq(jobOpeningsTable.id, id)).returning();
  if (!job) return res.status(404).json({ error: "Job not found" });
  res.json(job);
});

router.delete("/jobs/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(jobOpeningsTable).where(eq(jobOpeningsTable.id, id));
  res.json({ success: true });
});

router.get("/jobs/:id/applications", async (req, res) => {
  const jobId = Number(req.params.id);
  const apps = await db.select().from(jobApplicationsTable).where(eq(jobApplicationsTable.jobId, jobId)).orderBy(desc(jobApplicationsTable.createdAt));
  res.json(apps);
});

router.get("/applications", async (_req, res) => {
  const apps = await db.select().from(jobApplicationsTable).orderBy(desc(jobApplicationsTable.createdAt));
  res.json(apps);
});

router.post("/applications", async (req, res) => {
  const { jobId, fullName, email, phone, coverLetter, resumeUrl } = req.body;
  if (!jobId || !fullName || !email) return res.status(400).json({ error: "Job ID, full name, and email are required" });
  const [app] = await db.insert(jobApplicationsTable).values({
    jobId: Number(jobId),
    fullName, email,
    phone: phone || null,
    coverLetter: coverLetter || null,
    resumeUrl: resumeUrl || null,
    status: "New",
  }).returning();
  res.json(app);
});

router.put("/applications/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const [app] = await db.update(jobApplicationsTable).set({ status }).where(eq(jobApplicationsTable.id, id)).returning();
  if (!app) return res.status(404).json({ error: "Application not found" });
  res.json(app);
});

router.delete("/applications/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(jobApplicationsTable).where(eq(jobApplicationsTable.id, id));
  res.json({ success: true });
});

router.get("/general-applications", async (_req, res) => {
  const apps = await db.select().from(generalApplicationsTable).orderBy(desc(generalApplicationsTable.createdAt));
  res.json(apps);
});

router.post("/general-applications", async (req, res) => {
  const { fullName, email, phone, areaOfInterest, yearsExperience, currentRole, coverLetter, resumeUrl } = req.body;
  if (!fullName || !email || !areaOfInterest) return res.status(400).json({ error: "Full name, email, and area of interest are required" });
  const [app] = await db.insert(generalApplicationsTable).values({
    fullName, email,
    phone: phone || null,
    areaOfInterest,
    yearsExperience: yearsExperience || null,
    currentRole: currentRole || null,
    coverLetter: coverLetter || null,
    resumeUrl: resumeUrl || null,
    status: "New",
  }).returning();
  res.json(app);
});

router.put("/general-applications/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const [app] = await db.update(generalApplicationsTable).set({ status }).where(eq(generalApplicationsTable.id, id)).returning();
  if (!app) return res.status(404).json({ error: "Application not found" });
  res.json(app);
});

router.delete("/general-applications/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(generalApplicationsTable).where(eq(generalApplicationsTable.id, id));
  res.json({ success: true });
});

export default router;

import { Router } from "express";
import { db } from "@workspace/db";
import { portalUsersTable, portalContentTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";
import crypto from "crypto";

const router = Router();

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

router.post("/portal/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });

  const [user] = await db.select().from(portalUsersTable).where(eq(portalUsersTable.email, email.toLowerCase()));
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  if (user.password !== hashPassword(password)) return res.status(401).json({ error: "Invalid credentials" });
  if (!user.approved) return res.status(403).json({ error: "Your account is pending approval. You will be notified once access is granted." });

  const { password: _, ...safeUser } = user;
  res.json({ user: safeUser });
});

router.post("/portal/register", async (req, res) => {
  const { email, password, name, company, role } = req.body;
  if (!email || !password || !name) return res.status(400).json({ error: "Name, email, and password are required" });

  const existing = await db.select().from(portalUsersTable).where(eq(portalUsersTable.email, email.toLowerCase()));
  if (existing.length > 0) return res.status(409).json({ error: "An account with this email already exists" });

  const [user] = await db.insert(portalUsersTable).values({
    email: email.toLowerCase(),
    password: hashPassword(password),
    name,
    company: company || null,
    role: role || "investor",
    approved: false,
  }).returning();

  const { password: _, ...safeUser } = user;
  res.status(201).json({ user: safeUser, message: "Registration successful. Your account is pending approval." });
});

router.get("/portal/users", async (_req, res) => {
  const users = await db.select({
    id: portalUsersTable.id,
    email: portalUsersTable.email,
    name: portalUsersTable.name,
    company: portalUsersTable.company,
    role: portalUsersTable.role,
    approved: portalUsersTable.approved,
    createdAt: portalUsersTable.createdAt,
  }).from(portalUsersTable).orderBy(desc(portalUsersTable.createdAt));
  res.json(users);
});

router.put("/portal/users/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { approved, role } = req.body;
  const [user] = await db.update(portalUsersTable)
    .set({ approved, role })
    .where(eq(portalUsersTable.id, id))
    .returning();
  if (!user) return res.status(404).json({ error: "User not found" });
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

router.delete("/portal/users/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(portalUsersTable).where(eq(portalUsersTable.id, id));
  res.json({ success: true });
});

router.get("/portal/content", async (_req, res) => {
  const content = await db.select().from(portalContentTable).orderBy(asc(portalContentTable.sortOrder), desc(portalContentTable.createdAt));
  res.json(content);
});

router.get("/portal/content/:slug", async (req, res) => {
  const [item] = await db.select().from(portalContentTable).where(eq(portalContentTable.slug, req.params.slug));
  if (!item) return res.status(404).json({ error: "Content not found" });
  res.json(item);
});

router.post("/portal/content", async (req, res) => {
  const { title, slug, category, description, coverImage, content, accessLevel, featured, sortOrder } = req.body;
  const [item] = await db.insert(portalContentTable).values({
    title,
    slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    category: category || "General",
    description,
    coverImage: coverImage || null,
    content: content || null,
    accessLevel: accessLevel || "all",
    featured: featured || false,
    sortOrder: sortOrder || 0,
  }).returning();
  res.status(201).json(item);
});

router.put("/portal/content/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, slug, category, description, coverImage, content, accessLevel, featured, sortOrder } = req.body;
  const [item] = await db.update(portalContentTable)
    .set({ title, slug, category, description, coverImage, content, accessLevel, featured, sortOrder, updatedAt: new Date() })
    .where(eq(portalContentTable.id, id))
    .returning();
  if (!item) return res.status(404).json({ error: "Content not found" });
  res.json(item);
});

router.delete("/portal/content/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(portalContentTable).where(eq(portalContentTable.id, id));
  res.json({ success: true });
});

export default router;

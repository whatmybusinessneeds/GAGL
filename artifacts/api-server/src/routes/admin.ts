import { Router } from "express";
import { db } from "@workspace/db";
import { siteSettingsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router = Router();

const DEFAULT_ADMIN_PASSWORD = "cagl2026";

async function getAdminPassword(): Promise<string> {
  const [row] = await db.select().from(siteSettingsTable).where(eq(siteSettingsTable.key, "admin_password"));
  return row?.value || DEFAULT_ADMIN_PASSWORD;
}

router.post("/admin/login", async (req, res) => {
  const { password } = req.body;
  const currentPassword = await getAdminPassword();
  if (password === currentPassword) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: "Invalid password" });
  }
});

router.post("/admin/change-password", async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ error: "Current and new password are required" });
  if (newPassword.length < 4) return res.status(400).json({ error: "New password must be at least 4 characters" });

  const storedPassword = await getAdminPassword();
  if (currentPassword !== storedPassword) return res.status(401).json({ error: "Current password is incorrect" });

  const existing = await db.select().from(siteSettingsTable).where(eq(siteSettingsTable.key, "admin_password"));
  if (existing.length > 0) {
    await db.update(siteSettingsTable).set({ value: newPassword }).where(eq(siteSettingsTable.key, "admin_password"));
  } else {
    await db.insert(siteSettingsTable).values({ key: "admin_password", value: newPassword });
  }

  res.json({ success: true, message: "Password changed successfully" });
});

export default router;

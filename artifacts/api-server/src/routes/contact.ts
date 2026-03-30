import { Router } from "express";
import { db } from "@workspace/db";
import { contactMessagesTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const router = Router();

const VALID_STATUSES = ["New", "Read", "Replied", "Archived"];

router.get("/contact-messages", async (_req, res) => {
  try {
    const messages = await db.select().from(contactMessagesTable).orderBy(desc(contactMessagesTable.createdAt));
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

router.post("/contact-messages", async (req, res) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ error: "Name, email, and message are required" });
    const [msg] = await db.insert(contactMessagesTable).values({
      name, email,
      phone: phone || null,
      company: company || null,
      subject: subject || "General Inquiry",
      message,
      status: "New",
    }).returning();
    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: "Failed to submit message" });
  }
});

router.put("/contact-messages/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid message ID" });
    const { status } = req.body;
    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}` });
    }
    const [msg] = await db.update(contactMessagesTable).set({ status }).where(eq(contactMessagesTable.id, id)).returning();
    if (!msg) return res.status(404).json({ error: "Message not found" });
    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: "Failed to update message" });
  }
});

router.delete("/contact-messages/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid message ID" });
    await db.delete(contactMessagesTable).where(eq(contactMessagesTable.id, id));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete message" });
  }
});

export default router;

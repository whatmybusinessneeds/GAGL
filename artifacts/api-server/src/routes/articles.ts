import { Router } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";
import * as cheerio from "cheerio";

const router = Router();

router.get("/articles", async (_req, res) => {
  const articles = await db.select().from(articlesTable).orderBy(asc(articlesTable.sortOrder), desc(articlesTable.createdAt));
  res.json(articles);
});

router.get("/articles/:slug", async (req, res) => {
  const [article] = await db.select().from(articlesTable).where(eq(articlesTable.slug, req.params.slug));
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
});

router.post("/articles", async (req, res) => {
  const { title, slug, date, type, summary, content, image, sourceUrl, sortOrder } = req.body;
  const generatedSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const [article] = await db.insert(articlesTable).values({
    title,
    slug: generatedSlug,
    date,
    type: type || "Press Release",
    summary: summary || null,
    content: content || null,
    image: image || null,
    sourceUrl: sourceUrl || null,
    sortOrder: sortOrder || 0,
  }).returning();
  res.status(201).json(article);
});

router.put("/articles/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, slug, date, type, summary, content, image, sourceUrl, sortOrder } = req.body;
  const [article] = await db.update(articlesTable)
    .set({ title, slug, date, type, summary, content, image, sourceUrl, sortOrder, updatedAt: new Date() })
    .where(eq(articlesTable.id, id))
    .returning();
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
});

router.delete("/articles/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(articlesTable).where(eq(articlesTable.id, id));
  res.json({ success: true });
});

router.post("/articles/scrape", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; CAGLBot/1.0)",
        "Accept": "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return res.status(400).json({ error: `Failed to fetch URL: ${response.status}` });
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const title =
      $('meta[property="og:title"]').attr("content") ||
      $('meta[name="twitter:title"]').attr("content") ||
      $("title").text() ||
      "";

    const summary =
      $('meta[property="og:description"]').attr("content") ||
      $('meta[name="description"]').attr("content") ||
      $('meta[name="twitter:description"]').attr("content") ||
      "";

    const image =
      $('meta[property="og:image"]').attr("content") ||
      $('meta[name="twitter:image"]').attr("content") ||
      "";

    const dateStr =
      $('meta[property="article:published_time"]').attr("content") ||
      $('meta[name="date"]').attr("content") ||
      $("time").first().attr("datetime") ||
      "";

    $("script, style, nav, header, footer, aside, .sidebar, .nav, .menu, .ad, .advertisement, .social-share, .comments, .related-posts, noscript, iframe").remove();

    const articleEl = $("article").first();
    let contentHtml = "";

    if (articleEl.length) {
      contentHtml = articleEl.html() || "";
    } else {
      const mainEl = $("main, [role='main'], .post-content, .article-content, .entry-content, .content, #content").first();
      if (mainEl.length) {
        contentHtml = mainEl.html() || "";
      } else {
        const paragraphs = $("p").toArray();
        contentHtml = paragraphs
          .map((p) => $.html(p))
          .filter((h) => h.length > 50)
          .join("\n");
      }
    }

    const $content = cheerio.load(contentHtml);
    $content("script, style, nav, header, footer, aside, .ad, .advertisement, .social-share, .comments, iframe, noscript").remove();

    const cleanedParagraphs: string[] = [];
    $content("p, h1, h2, h3, h4, h5, h6, blockquote, ul, ol").each((_, el) => {
      const text = $content(el).text().trim();
      if (text.length > 10) {
        const tag = (el as any).tagName || "p";
        cleanedParagraphs.push(`<${tag}>${$content(el).html()}</${tag}>`);
      }
    });

    const cleanContent = cleanedParagraphs.join("\n") || contentHtml;

    let formattedDate = "";
    if (dateStr) {
      try {
        const d = new Date(dateStr);
        formattedDate = d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "2-digit" });
      } catch {
        formattedDate = dateStr;
      }
    }

    res.json({
      title: title.trim(),
      summary: summary.trim(),
      content: cleanContent,
      image: image.trim(),
      date: formattedDate,
      sourceUrl: url,
    });
  } catch (err: any) {
    res.status(500).json({ error: `Scraping failed: ${err.message}` });
  }
});

export default router;

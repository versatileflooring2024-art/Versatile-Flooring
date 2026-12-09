"use server";

import { sql } from "drizzle-orm";
import { z } from "zod";
import { requireAdmin } from "@/lib/api/auth.functions";
import { db } from "@/lib/db";

const blockSchema = z.object({
  id: z.string().min(1).max(160),
  type: z.enum(["hero", "text", "image", "cta", "features", "faq", "testimonial", "spacer", "divider", "button", "gallery", "list", "video", "stats", "steps", "icon-grid", "logo-strip", "promo-banner", "contact-card", "trust-bar", "comparison", "notice", "product-card", "product-grid", "swatches", "split", "before-after", "benefits", "service-area", "feature-table", "quote-cta", "sample-cta", "room-inspiration", "care-guide", "install-timeline", "material-selector", "room-matrix", "faq-accordion", "caption-gallery", "appointment-cta", "prep-checklist", "floor-anatomy"]),
  title: z.string().max(500),
  body: z.string().max(10000),
  imageUrl: z.string().max(2000).optional(),
  imageUrls: z.string().max(20000).optional(),
  buttonText: z.string().max(200).optional(),
  buttonUrl: z.string().max(2000).optional(),
  background: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  textColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  align: z.enum(["left", "center"]),
  paddingY: z.number().int().min(32).max(144).optional(),
  contentWidth: z.enum(["narrow", "normal", "wide"]).optional(),
  buttonBackground: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  buttonColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  headingSize: z.number().int().min(16).max(80).optional(),
  bodySize: z.number().int().min(10).max(32).optional(),
  radius: z.number().int().min(0).max(48).optional(),
});

const pageDraftSchema = z.object({
  path: z.string().min(1).max(300).startsWith("/"),
  pageName: z.string().min(1).max(200),
  blocks: z.array(blockSchema).min(1).max(80),
});

let tableReady: Promise<void> | null = null;

function ensureTable() {
  if (!tableReady) {
    tableReady = db.run(sql`
      CREATE TABLE IF NOT EXISTS page_builder_drafts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        page_path TEXT NOT NULL UNIQUE,
        page_name TEXT NOT NULL,
        content_json TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `).then(() => undefined).catch((error) => {
      tableReady = null;
      throw error;
    });
  }
  return tableReady;
}

export async function loadPageDraft(args: { data: { path: string } }) {
  await requireAdmin();
  const { path } = z.object({ path: z.string().min(1).max(300).startsWith("/") }).parse(args.data);
  await ensureTable();
  const rows = await db.all(sql`
    SELECT page_path, page_name, content_json, updated_at
    FROM page_builder_drafts WHERE page_path = ${path} LIMIT 1
  `);
  const row = rows[0] as { page_path: string; page_name: string; content_json: string; updated_at: string } | undefined;
  if (!row) return null;
  try {
    const parsed = JSON.parse(row.content_json);
    const validated = pageDraftSchema.parse({ path: row.page_path, pageName: row.page_name, ...parsed });
    return { ...validated, updatedAt: row.updated_at };
  } catch {
    throw new Error("The saved page draft could not be read. The stored content was left unchanged.");
  }
}

export async function savePageDraft(args: { data: z.infer<typeof pageDraftSchema> }) {
  await requireAdmin();
  const data = pageDraftSchema.parse(args.data);
  await ensureTable();
  const content = JSON.stringify({ blocks: data.blocks });
  await db.run(sql`
    INSERT INTO page_builder_drafts (page_path, page_name, content_json, updated_at)
    VALUES (${data.path}, ${data.pageName}, ${content}, datetime('now'))
    ON CONFLICT(page_path) DO UPDATE SET
      page_name = excluded.page_name,
      content_json = excluded.content_json,
      updated_at = datetime('now')
  `);
  return { success: true, path: data.path };
}

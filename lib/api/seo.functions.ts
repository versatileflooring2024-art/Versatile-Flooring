"use server";

import { z } from "zod";
import { eq, sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/api/auth.functions";
import type { SeoSetting } from "@/lib/seo-types";

const seoSchema = z.object({
  path: z.string().min(1).startsWith("/"),
  title: z.string().default(""),
  description: z.string().default(""),
  keywords: z.string().default(""),
  ogTitle: z.string().default(""),
  ogDescription: z.string().default(""),
  ogImage: z.string().default(""),
  canonical: z.string().default(""),
  robots: z.string().default("index,follow"),
  schemaJson: z.string().default(""),
});

function normalizePath(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "/";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, "") : withSlash;
}

let seoTableReady: Promise<void> | null = null;

function ensureSeoTable() {
  // Public Cloudflare Workers without a configured Turso database use the
  // empty read-only fallback client. Do not repeatedly attempt DDL there:
  // it can fail on every request and waste the Worker's 10ms CPU budget.
  const isCloudflareWorkerWithoutDatabase =
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers" &&
    !process.env.TURSO_DATABASE_URL;

  if (isCloudflareWorkerWithoutDatabase) {
    seoTableReady ??= Promise.resolve();
    return seoTableReady;
  }

  if (!seoTableReady) {
    seoTableReady = Promise.resolve(
      db.run(sql`
        CREATE TABLE IF NOT EXISTS seo_settings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          path TEXT NOT NULL UNIQUE,
          title TEXT NOT NULL DEFAULT '',
          description TEXT NOT NULL DEFAULT '',
          keywords TEXT NOT NULL DEFAULT '',
          ogTitle TEXT NOT NULL DEFAULT '',
          ogDescription TEXT NOT NULL DEFAULT '',
          ogImage TEXT NOT NULL DEFAULT '',
          canonical TEXT NOT NULL DEFAULT '',
          robots TEXT NOT NULL DEFAULT 'index,follow',
          schemaJson TEXT NOT NULL DEFAULT '',
          createdAt TEXT NOT NULL DEFAULT (datetime('now')),
          updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `),
    )
      .then(() => undefined)
      .catch((error) => {
        seoTableReady = null;
        throw error;
      });
  }
  return seoTableReady;
}

export async function listSeoSettings(): Promise<SeoSetting[]> {
  await ensureSeoTable();
  return (await db
    .select()
    .from(schema.seoSettings)
    .orderBy(schema.seoSettings.path)
    .all()) as SeoSetting[];
}

export async function getSeoSetting(args: {
  data: { path: string };
}): Promise<SeoSetting | null> {
  const { path } = z.object({ path: z.string() }).parse(args.data);

  try {
    await ensureSeoTable();
    const row = await db
      .select()
      .from(schema.seoSettings)
      .where(eq(schema.seoSettings.path, normalizePath(path)))
      .get();
    return (row as SeoSetting | undefined) ?? null;
  } catch {
    return null;
  }
}

export async function upsertSeoSetting(args: {
  data: z.infer<typeof seoSchema>;
}) {
  await requireAdmin();
  const data = seoSchema.parse(args.data);
  const path = normalizePath(data.path);
  await ensureSeoTable();

  await db
    .insert(schema.seoSettings)
    .values({
      path,
      title: data.title,
      description: data.description,
      keywords: data.keywords,
      ogTitle: data.ogTitle,
      ogDescription: data.ogDescription,
      ogImage: data.ogImage,
      canonical: data.canonical,
      robots: data.robots,
      schemaJson: data.schemaJson,
    })
    .onConflictDoUpdate({
      target: schema.seoSettings.path,
      set: {
        title: data.title,
        description: data.description,
        keywords: data.keywords,
        ogTitle: data.ogTitle,
        ogDescription: data.ogDescription,
        ogImage: data.ogImage,
        canonical: data.canonical,
        robots: data.robots,
        schemaJson: data.schemaJson,
        updatedAt: sql`datetime('now')`,
      },
    })
    .run();

  return { success: true, path };
}

export async function deleteSeoSetting(args: { data: { path: string } }) {
  await requireAdmin();
  const { path } = z.object({ path: z.string() }).parse(args.data);
  await ensureSeoTable();
  await db
    .delete(schema.seoSettings)
    .where(eq(schema.seoSettings.path, normalizePath(path)))
    .run();
  return { success: true };
}

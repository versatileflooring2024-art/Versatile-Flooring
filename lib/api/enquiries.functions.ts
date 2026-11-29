"use server";

import { z } from "zod";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { enquiries } from "@/lib/db/schema";

const enquirySchema = z.object({
  source: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(50).optional(),
  message: z.string().trim().max(10000).optional(),
  metadata: z.string().trim().max(20000).optional(),
  newsletterOptIn: z.boolean().default(false),
});

let enquiriesTableReady: Promise<void> | null = null;

function ensureEnquiriesTable() {
  if (!enquiriesTableReady) {
    enquiriesTableReady = Promise.resolve(
      db.run(sql`
        CREATE TABLE IF NOT EXISTS enquiries (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          source TEXT NOT NULL,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          message TEXT,
          metadata TEXT,
          newsletterOptIn INTEGER NOT NULL DEFAULT 0,
          status TEXT NOT NULL DEFAULT 'new',
          createdAt TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `),
    )
      .then(() => undefined)
      .catch((error) => {
        enquiriesTableReady = null;
        throw error;
      });
  }
  return enquiriesTableReady;
}

export async function createEnquiry(args: { data: z.input<typeof enquirySchema> }) {
  const data = enquirySchema.parse(args.data);
  await ensureEnquiriesTable();
  const result = await db
    .insert(enquiries)
    .values({
      source: data.source,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      message: data.message || null,
      metadata: data.metadata || null,
      newsletterOptIn: data.newsletterOptIn ? 1 : 0,
    })
    .returning();
  return { success: true, id: result[0]?.id };
}

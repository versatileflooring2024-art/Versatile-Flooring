"use server";

import { z } from "zod";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { callbackRequests } from "@/lib/db/schema";

const callbackRequestSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  email: z.string().trim().email("Enter a valid email address"),
  newsletterOptIn: z.boolean().default(false),
  productSlug: z.string().trim().max(200).optional(),
  productName: z.string().trim().max(300).optional(),
});

let callbackTableReady: Promise<void> | null = null;

function ensureCallbackTable() {
  if (!callbackTableReady) {
    callbackTableReady = Promise.resolve(
      db.run(sql`
        CREATE TABLE IF NOT EXISTS callback_requests (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          firstName TEXT NOT NULL,
          lastName TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL,
          newsletterOptIn INTEGER NOT NULL DEFAULT 0,
          productSlug TEXT,
          productName TEXT,
          status TEXT NOT NULL DEFAULT 'new',
          createdAt TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `),
    )
      .then(() => undefined)
      .catch((error) => {
        callbackTableReady = null;
        throw error;
      });
  }
  return callbackTableReady;
}

export async function createCallbackRequest(args: {
  data: z.infer<typeof callbackRequestSchema>;
}) {
  const data = callbackRequestSchema.parse(args.data);
  await ensureCallbackTable();
  const result = await db
    .insert(callbackRequests)
    .values({
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      newsletterOptIn: data.newsletterOptIn ? 1 : 0,
      productSlug: data.productSlug || null,
      productName: data.productName || null,
    })
    .returning();

  return { success: true, id: result[0]?.id };
}

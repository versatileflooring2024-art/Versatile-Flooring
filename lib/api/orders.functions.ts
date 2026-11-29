"use server";

import { z } from "zod";
import crypto from "node:crypto";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/api/auth.functions";

function generateOrderNumber(): string {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  const rand = crypto.randomBytes(12).toString("hex").toUpperCase();
  return `HF-${y}${m}${d}-${rand}`;
}

let ordersTableReady: Promise<void> | null = null;

function ensureOrdersTable() {
  if (!ordersTableReady) {
    ordersTableReady = Promise.resolve(
      db.run(sql`
        CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          orderNumber TEXT NOT NULL UNIQUE,
          customerName TEXT NOT NULL,
          customerEmail TEXT NOT NULL,
          customerPhone TEXT,
          shippingAddress TEXT NOT NULL,
          shippingCity TEXT NOT NULL,
          shippingPostcode TEXT NOT NULL,
          shippingCountry TEXT NOT NULL DEFAULT 'Canada',
          items TEXT NOT NULL DEFAULT '[]',
          subtotal REAL NOT NULL,
          shippingCost REAL NOT NULL DEFAULT 0,
          total REAL NOT NULL,
          status TEXT NOT NULL DEFAULT 'pending',
          paymentStatus TEXT NOT NULL DEFAULT 'unpaid',
          paymentIntentId TEXT,
          notes TEXT,
          createdAt TEXT NOT NULL DEFAULT (datetime('now')),
          updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `),
    )
      .then(() => undefined)
      .catch((error) => {
        ordersTableReady = null;
        throw error;
      });
  }
  return ordersTableReady;
}

const createOrderSchema = z.object({
  customerName: z.string().min(1).max(200),
  customerEmail: z.string().email().max(320),
  customerPhone: z.string().max(50).optional(),
  shippingAddress: z.string().min(1).max(500),
  shippingCity: z.string().min(1).max(200),
  shippingPostcode: z.string().min(1).max(30),
  shippingCountry: z.string().max(100).default("Canada"),
  items: z.string().max(100_000),
  subtotal: z.number().min(0),
  shippingCost: z.number().min(0),
  total: z.number().min(0),
});

export async function createOrder(args: { data: z.input<typeof createOrderSchema> }) {
  await requireAdmin();
  const data = createOrderSchema.parse(args.data);
  await ensureOrdersTable();
  const orderNumber = generateOrderNumber();
  const result = await db
    .insert(orders)
    .values({
      orderNumber,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone ?? null,
      shippingAddress: data.shippingAddress,
      shippingCity: data.shippingCity,
      shippingPostcode: data.shippingPostcode,
      shippingCountry: data.shippingCountry ?? "Canada",
      items: data.items,
      subtotal: data.subtotal,
      shippingCost: data.shippingCost,
      total: data.total,
      paymentIntentId: null,
      status: "pending",
      paymentStatus: "unpaid",
    })
    .returning();
  return result[0];
}

export async function submitOrderRequest(args: { data: z.input<typeof createOrderSchema> }) {
  const data = createOrderSchema.parse(args.data);
  await ensureOrdersTable();
  const orderNumber = generateOrderNumber();
  const result = await db
    .insert(orders)
    .values({
      orderNumber,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone ?? null,
      shippingAddress: data.shippingAddress,
      shippingCity: data.shippingCity,
      shippingPostcode: data.shippingPostcode,
      shippingCountry: data.shippingCountry ?? "Canada",
      items: data.items,
      subtotal: data.subtotal,
      shippingCost: data.shippingCost,
      total: data.total,
      paymentIntentId: null,
      status: "pending",
      paymentStatus: "unpaid",
    })
    .returning();
  return { success: true, orderNumber: result[0]?.orderNumber };
}

const orderNumberSchema = z.object({ orderNumber: z.string().min(1).max(100) });

export async function getOrder(args: { data: z.infer<typeof orderNumberSchema> }) {
  await requireAdmin();
  const data = orderNumberSchema.parse(args.data);
  await ensureOrdersTable();
  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, data.orderNumber))
    .limit(1)
    .all();
  return result[0] ?? null;
}

const listSchema = z
  .object({
    status: z.string().max(50).optional(),
    search: z.string().max(200).optional(),
    limit: z.number().int().min(1).max(500).optional(),
    offset: z.number().int().min(0).optional(),
  })
  .optional();

export async function listOrders(args?: { data?: z.infer<typeof listSchema> }) {
  await requireAdmin();
  const data = listSchema.parse(args?.data);
  await ensureOrdersTable();
  const results = await db.select().from(orders).orderBy(desc(orders.createdAt)).all();
  let filtered = results;
  if (data?.status) {
    filtered = filtered.filter((o) => o.status === data.status);
  }
  if (data?.search) {
    const s = data.search.toLowerCase();
    filtered = filtered.filter(
      (o) =>
        o.orderNumber.toLowerCase().includes(s) ||
        o.customerName.toLowerCase().includes(s) ||
        o.customerEmail.toLowerCase().includes(s),
    );
  }
  const limit = data?.limit ?? 50;
  const offset = data?.offset ?? 0;
  return {
    orders: filtered.slice(offset, offset + limit),
    total: filtered.length,
  };
}

const updateOrderSchema = z.object({
  orderNumber: z.string().min(1).max(100),
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
  paymentStatus: z.enum(["paid", "unpaid", "refunded"]).optional(),
  notes: z.string().max(5000).optional(),
});

export async function updateOrderStatus(args: { data: z.infer<typeof updateOrderSchema> }) {
  await requireAdmin();
  const data = updateOrderSchema.parse(args.data);
  await ensureOrdersTable();
  const updateData: Partial<typeof orders.$inferInsert> = {
    status: data.status,
    updatedAt: new Date().toISOString(),
  };
  if (data.paymentStatus) updateData.paymentStatus = data.paymentStatus;
  if (data.notes !== undefined) updateData.notes = data.notes;
  await db.update(orders).set(updateData).where(eq(orders.orderNumber, data.orderNumber)).run();
  return { success: true };
}

const emailSchema = z.object({ email: z.string().email().max(320) });

export async function getOrdersByEmail(args: { data: z.infer<typeof emailSchema> }) {
  await requireAdmin();
  const data = emailSchema.parse(args.data);
  await ensureOrdersTable();
  return await db
    .select()
    .from(orders)
    .where(eq(orders.customerEmail, data.email))
    .orderBy(desc(orders.createdAt))
    .all();
}

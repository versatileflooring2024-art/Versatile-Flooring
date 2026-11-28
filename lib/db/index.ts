import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import path from "node:path";
import * as schema from "./schema";

type Query =
  string | { sql: string; args?: unknown[] | Record<string, unknown> };

const isCloudflareWorkers =
  typeof navigator !== "undefined" &&
  navigator.userAgent === "Cloudflare-Workers";

function createUnavailableClient() {
  const unavailable = async () => {
    throw new Error("Database is not configured on Cloudflare Workers");
  };

  return {
    execute: async (query: Query) => {
      const sql = typeof query === "string" ? query : query.sql;
      if (/^\s*(select|pragma|with)\b/i.test(sql)) {
        return { rows: [], columns: [], rowsAffected: 0 };
      }
      return unavailable();
    },
    batch: unavailable,
    transaction: unavailable,
    close: () => undefined,
  } as unknown as ReturnType<typeof createClient>;
}

function createRuntimeClient() {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  if (tursoUrl) {
    return createClient({
      url: tursoUrl,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }

  if (isCloudflareWorkers) return createUnavailableClient();

  const dbPath = path.resolve(process.cwd(), "data/products.db");
  return createClient({
    url: `file:${dbPath}`,
  });
}

const client = createRuntimeClient();

export const db = drizzle(client, { schema });

export { schema };

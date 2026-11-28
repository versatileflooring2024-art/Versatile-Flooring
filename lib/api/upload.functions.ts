"use server";

import { z } from "zod";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { requireAdmin } from "@/lib/api/auth.functions";

const UPLOAD_DIR = path.resolve(process.cwd(), "public/uploads");
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const uploadSchema = z.object({
  fileName: z.string().min(1).max(255),
  data: z.string().min(1).max(7_000_000),
});

function detectImageExtension(buffer: Buffer) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return ".jpg";
  }
  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return ".png";
  }
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

export async function uploadImage(args: { data: z.infer<typeof uploadSchema> }) {
  await requireAdmin();
  const data = uploadSchema.parse(args.data);
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(data.data) || data.data.length % 4 !== 0) {
    throw new Error("Invalid image data");
  }
  if (!ALLOWED_EXTENSIONS.has(path.extname(data.fileName).toLowerCase())) {
    throw new Error("Unsupported image type");
  }

  const buffer = Buffer.from(data.data, "base64");
  if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error("Invalid image size");
  }
  const extension = detectImageExtension(buffer);
  if (!extension) throw new Error("Unsupported image type");

  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const unique = crypto.randomBytes(16).toString("hex");
  const savedName = `${unique}${extension}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, savedName), buffer, { flag: "wx" });

  return { url: `/uploads/${savedName}` };
}

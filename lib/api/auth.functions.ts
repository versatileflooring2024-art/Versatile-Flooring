"use server";

import { cookies } from "next/headers";
import crypto from "node:crypto";
import { z } from "zod";

const COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 8;

const loginSchema = z.object({ password: z.string().min(1) });

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET;
}

function sign(value: string, secret: string) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

function secureEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function createSessionToken() {
  const secret = getSessionSecret();
  if (!secret) return null;
  const payload = Buffer.from(
    JSON.stringify({ v: 1, exp: Date.now() + SESSION_MAX_AGE * 1000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

function isSessionTokenValid(token: string | undefined) {
  const secret = getSessionSecret();
  if (!secret || !token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !secureEqual(signature, sign(payload, secret))) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      v?: number;
      exp?: number;
    };
    return parsed.v === 1 && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function login(args: { data: { password: string } }) {
  const { password } = loginSchema.parse(args.data);
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) return { success: false };

  const provided = crypto.createHash("sha256").update(password).digest();
  const expected = crypto.createHash("sha256").update(adminPassword).digest();
  if (!crypto.timingSafeEqual(provided, expected)) return { success: false };

  const token = createSessionToken();
  if (!token) return { success: false };

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_MAX_AGE,
  });
  return { success: true };
}

export async function logout() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
  return { success: true };
}

export async function checkAuth() {
  const store = await cookies();
  return { authenticated: isSessionTokenValid(store.get(COOKIE_NAME)?.value) };
}

export async function requireAdmin() {
  const { authenticated } = await checkAuth();
  if (!authenticated) throw new Error("Unauthorized");
}

import crypto from "crypto";
import { NextResponse } from "next/server";

// Shared server-side admin auth (L-2 / L-3 fix).
//
// Token format: "<sessionId>.<expiryUnixSeconds>.<signature>"
//   signature = HMAC-SHA256(ADMIN_JWT_SECRET, sessionId + "." + expiry)
//   sessionId = 32 random hex chars, expiry = now + TOKEN_TTL_SECONDS.
//
// Properties:
// - The token is NEVER accepted from a URL query string (?token=) — only
//   from the `Authorization: Bearer <token>` header, so it never lands in
//   server access logs, browser history, or Referer headers.
// - The old deterministic token (HMAC of the password, no expiry) is NOT
//   accepted anymore: it has no dots, so verifyAdminToken() rejects it.
//   Any session created before this fix must log in again.
// - Fail-closed: if ADMIN_PASSWORD / ADMIN_JWT_SECRET are not configured,
//   every admin check returns 503 instead of accepting anything.

export const TOKEN_TTL_SECONDS = 8 * 60 * 60; // 8 hours

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_JWT_SECRET);
}

export function generateAuthToken() {
  const secret = process.env.ADMIN_JWT_SECRET;
  const sessionId = crypto.randomBytes(16).toString("hex");
  const expiry = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS;
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(`${sessionId}.${expiry}`);
  const signature = hmac.digest("hex");
  return `${sessionId}.${expiry}.${signature}`;
}

export function verifyAdminToken(token) {
  if (!isAdminConfigured()) return false;
  if (typeof token !== "string") return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [sessionId, expiryStr, signature] = parts;

  // sessionId must be exactly the 32 hex chars generateAuthToken() emits.
  if (!/^[0-9a-f]{32}$/.test(sessionId)) return false;

  const expiry = Number(expiryStr);
  if (!Number.isFinite(expiry) || expiry * 1000 <= Date.now()) return false;

  const expected = crypto
    .createHmac("sha256", process.env.ADMIN_JWT_SECRET)
    .update(`${sessionId}.${expiry}`)
    .digest("hex");

  const a = Buffer.from(signature, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

// Constant-time password comparison (equal-length buffers only).
export function passwordsMatch(candidate, expected) {
  if (typeof candidate !== "string" || typeof expected !== "string") {
    return false;
  }
  const a = Buffer.from(candidate, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

// Bearer token from the Authorization header ONLY. Query strings are
// deliberately not read here — a token in a URL leaks into logs/history.
export function getBearerToken(request) {
  const header = request.headers.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1].trim() : null;
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { success: false, error: "Unauthorized. Admin authentication required." },
    { status: 401 }
  );
}

export function notConfiguredResponse() {
  return NextResponse.json(
    {
      success: false,
      authenticated: false,
      error: "Admin authentication is not configured.",
    },
    { status: 503 }
  );
}

// Guard for protected route handlers. Returns a NextResponse (401/503) when
// the request is NOT authorized, or null when it is. Usage:
//   const authError = requireAdmin(request);
//   if (authError) return authError;
export function requireAdmin(request) {
  if (!isAdminConfigured()) {
    return notConfiguredResponse();
  }
  const token = getBearerToken(request);
  if (!token || !verifyAdminToken(token)) {
    return unauthorizedResponse();
  }
  return null;
}

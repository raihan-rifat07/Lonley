import { NextResponse } from "next/server";
import {
  isAdminConfigured,
  generateAuthToken,
  verifyAdminToken,
  passwordsMatch,
  getBearerToken,
  notConfiguredResponse,
  unauthorizedResponse,
} from "@/lib/adminAuth";

// Admin auth is fail-closed: both secrets must come from the environment.
// There is intentionally no hardcoded fallback — the previous defaults
// were public in this repo, so anyone could compute a valid admin token.
//
// Tokens are expiring, random-session HMACs (see lib/adminAuth.js) and are
// accepted ONLY via the `Authorization: Bearer` header. The old
// deterministic token and `?token=` in the URL are no longer accepted.

// POST: Authenticate Admin Password
export async function POST(request) {
  try {
    if (!isAdminConfigured()) {
      return notConfiguredResponse();
    }

    const body = await request.json();
    const { password } = body;

    const expectedPassword = process.env.ADMIN_PASSWORD;

    if (
      !password ||
      typeof password !== "string" ||
      !passwordsMatch(password.trim(), expectedPassword.trim())
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid password. Access denied." },
        { status: 401 }
      );
    }

    const token = generateAuthToken();

    return NextResponse.json({
      success: true,
      token,
      message: "Admin authenticated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Authentication failed" },
      { status: 500 }
    );
  }
}

// GET: Verify existing token session (Bearer header only — no ?token=).
export async function GET(request) {
  try {
    if (!isAdminConfigured()) {
      return notConfiguredResponse();
    }

    const token = getBearerToken(request);

    if (!token) {
      return NextResponse.json(
        { success: false, authenticated: false },
        { status: 401 }
      );
    }

    if (verifyAdminToken(token)) {
      return NextResponse.json({ success: true, authenticated: true });
    }

    return unauthorizedResponse();
  } catch (error) {
    return NextResponse.json(
      { success: false, authenticated: false },
      { status: 500 }
    );
  }
}

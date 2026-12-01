import { NextResponse } from "next/server";
import crypto from "crypto";

// Admin auth is fail-closed: both secrets must come from the environment.
// There is intentionally no hardcoded fallback — the previous defaults
// were public in this repo, so anyone could compute a valid admin token.
function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_JWT_SECRET);
}

function getExpectedPassword() {
  return process.env.ADMIN_PASSWORD;
}

function generateAuthToken(password) {
  const secret = process.env.ADMIN_JWT_SECRET;
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(password + "_session_salt");
  return hmac.digest("hex");
}

function notConfiguredResponse() {
  return NextResponse.json(
    {
      success: false,
      authenticated: false,
      error: "Admin authentication is not configured.",
    },
    { status: 503 }
  );
}

// POST: Authenticate Admin Password
export async function POST(request) {
  try {
    if (!isAdminConfigured()) {
      return notConfiguredResponse();
    }

    const body = await request.json();
    const { password } = body;

    const expectedPassword = getExpectedPassword();

    if (!password || password.trim() !== expectedPassword.trim()) {
      return NextResponse.json(
        { success: false, error: "Invalid password. Access denied." },
        { status: 401 }
      );
    }

    const token = generateAuthToken(expectedPassword);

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

// GET: Verify existing token session
export async function GET(request) {
  try {
    if (!isAdminConfigured()) {
      return notConfiguredResponse();
    }

    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token") || request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ success: false, authenticated: false }, { status: 401 });
    }

    const expectedToken = generateAuthToken(getExpectedPassword());

    if (token === expectedToken) {
      return NextResponse.json({ success: true, authenticated: true });
    }

    return NextResponse.json({ success: false, authenticated: false }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, authenticated: false }, { status: 500 });
  }
}

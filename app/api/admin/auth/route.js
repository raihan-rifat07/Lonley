import { NextResponse } from "next/server";
import crypto from "crypto";

function getExpectedPassword() {
  return process.env.ADMIN_PASSWORD || "bluetooth2000";
}

function generateAuthToken(password) {
  const secret = process.env.ADMIN_JWT_SECRET || "bluetooth_era_secret_2026";
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(password + "_session_salt");
  return hmac.digest("hex");
}

// POST: Authenticate Admin Password
export async function POST(request) {
  try {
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

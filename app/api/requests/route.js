import { NextResponse } from "next/server";
import {
  getAllRequests,
  addRequest,
  updateRequestStatus,
  deleteRequest,
} from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

// Public song-request submissions stay open, but rate-limited so one client
// cannot flood the queue: 10 submissions per IP per minute.
const PUBLIC_REQUEST_LIMIT = 10;
const PUBLIC_REQUEST_WINDOW_MS = 60 * 1000;

// L-4: ids reaching Mongo must be non-empty strings — never an object, so a
// JSON body like {"id": {"$ne": ""}} cannot become a query operator.
function isValidId(id) {
  return typeof id === "string" && id.trim().length > 0;
}

const VALID_STATUSES = ["pending", "approved", "rejected", "done"];

// GET all requests
export async function GET() {
  try {
    const requests = await getAllRequests();
    return NextResponse.json({ success: true, requests });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch requests" },
      { status: 500 }
    );
  }
}

// POST create new song request (public — rate-limited, no admin auth).
export async function POST(request) {
  try {
    const { allowed } = checkRateLimit(
      `public-request:${getClientIp(request)}`,
      PUBLIC_REQUEST_LIMIT,
      PUBLIC_REQUEST_WINDOW_MS
    );
    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { songName, artist, senderName } = body;

    if (!songName && !artist) {
      return NextResponse.json(
        { success: false, error: "Song name or Artist is required." },
        { status: 400 }
      );
    }

    const newRequest = await addRequest({ songName, artist, senderName });
    return NextResponse.json({ success: true, request: newRequest });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit request" },
      { status: 500 }
    );
  }
}

// PATCH update request status
// Admin only (L-2).
export async function PATCH(request) {
  try {
    const authError = requireAdmin(request);
    if (authError) return authError;

    const body = await request.json();
    const { id, status } = body;

    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, error: "A valid string Request ID is required." },
        { status: 400 }
      );
    }

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          error: `Status must be one of: ${VALID_STATUSES.join(", ")}.`,
        },
        { status: 400 }
      );
    }

    const success = await updateRequestStatus(id, status);
    if (!success) {
      return NextResponse.json(
        { success: false, error: "Request not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: `Request updated to ${status}` });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update request" },
      { status: 500 }
    );
  }
}

// DELETE song request
// Admin only (L-2).
export async function DELETE(request) {
  try {
    const authError = requireAdmin(request);
    if (authError) return authError;

    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await request.json();
        id = body.id;
      } catch (e) {}
    }

    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, error: "A valid string Request ID is required." },
        { status: 400 }
      );
    }

    const success = await deleteRequest(id);
    return NextResponse.json({ success, message: `Request deleted.` });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete request" },
      { status: 500 }
    );
  }
}

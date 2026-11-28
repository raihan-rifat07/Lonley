import { NextResponse } from "next/server";
import {
  getAllRequests,
  addRequest,
  updateRequestStatus,
  deleteRequest,
} from "@/lib/db";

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

// POST create new song request
export async function POST(request) {
  try {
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
export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "Request ID and status are required." },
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
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await request.json();
        id = body.id;
      } catch (e) {}
    }

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Request ID is required." },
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

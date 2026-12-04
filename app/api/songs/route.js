import { NextResponse } from "next/server";
import { getAllSongs, addSong, updateSong, deleteSong } from "@/lib/db";
import { requireAdmin } from "@/lib/adminAuth";

// L-4: ids reaching Mongo must be non-empty strings — never an object, so a
// JSON body like {"id": {"$ne": ""}} cannot become a query operator.
function isValidId(id) {
  return typeof id === "string" && id.trim().length > 0;
}

function invalidIdResponse() {
  return NextResponse.json(
    { success: false, error: "A valid string ID is required." },
    { status: 400 }
  );
}

// GET all songs
export async function GET() {
  try {
    const songs = await getAllSongs();
    return NextResponse.json({ success: true, songs });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch songs" },
      { status: 500 }
    );
  }
}

// POST create new song (supports custom id or auto-generated id)
// Admin only (L-2): unauthenticated callers get 401 before any write.
export async function POST(request) {
  try {
    const authError = requireAdmin(request);
    if (authError) return authError;

    const body = await request.json();
    const { id, englishTitle, artist, videoId, duration, thumbnail } = body;

    if (id !== undefined && !isValidId(id)) {
      return invalidIdResponse();
    }

    if (!videoId || !englishTitle) {
      return NextResponse.json(
        { success: false, error: "YouTube Video ID and Song Title are required." },
        { status: 400 }
      );
    }

    const newSong = await addSong({
      id,
      englishTitle,
      artist,
      videoId,
      duration,
      thumbnail,
    });

    return NextResponse.json({ success: true, song: newSong });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create song" },
      { status: 500 }
    );
  }
}

// PUT update song (supports updating id as well)
// Admin only (L-2).
export async function PUT(request) {
  try {
    const authError = requireAdmin(request);
    if (authError) return authError;

    const body = await request.json();
    const { id, newId, englishTitle, artist, videoId, duration, thumbnail } = body;

    if (!isValidId(id) || (newId !== undefined && !isValidId(newId))) {
      return invalidIdResponse();
    }

    const updatedSong = await updateSong(id, {
      newId,
      englishTitle,
      artist,
      videoId,
      duration,
      thumbnail,
    });

    if (!updatedSong) {
      return NextResponse.json(
        { success: false, error: "Song not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, song: updatedSong });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update song" },
      { status: 500 }
    );
  }
}

// DELETE song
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
      return invalidIdResponse();
    }

    const success = await deleteSong(id);
    return NextResponse.json({ success, message: `Song ${id} removed.` });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete song" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { getAllSongs, addSong, updateSong, deleteSong } from "@/lib/db";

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
export async function POST(request) {
  try {
    const body = await request.json();
    const { id, hindiTitle, englishTitle, artist, videoId, duration, thumbnail } = body;

    if (!videoId || (!hindiTitle && !englishTitle)) {
      return NextResponse.json(
        { success: false, error: "YouTube Video ID and Song Title are required." },
        { status: 400 }
      );
    }

    const newSong = await addSong({
      id,
      hindiTitle,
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
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, newId, hindiTitle, englishTitle, artist, videoId, duration, thumbnail } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Song ID is required for update." },
        { status: 400 }
      );
    }

    const updatedSong = await updateSong(id, {
      newId,
      hindiTitle,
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
        { success: false, error: "Song ID is required for deletion." },
        { status: 400 }
      );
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

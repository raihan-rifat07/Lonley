import { NextResponse } from "next/server";

function extractYouTubeId(urlOrId) {
  if (!urlOrId) return null;
  const input = urlOrId.trim();

  // If already 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return input;
  }

  // Handle standard YouTube URLs
  try {
    const parsed = new URL(input);
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.searchParams.get("v")) {
        return parsed.searchParams.get("v");
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1]?.split("?")[0];
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1]?.split("?")[0];
      }
    }
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1).split("?")[0];
    }
  } catch (e) {
    // Regex fallback
    const match = input.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("url") || searchParams.get("videoId") || searchParams.get("q");

    if (!query) {
      return NextResponse.json(
        { success: false, error: "YouTube URL or Video ID is required." },
        { status: 400 }
      );
    }

    const videoId = extractYouTubeId(query);

    if (!videoId) {
      return NextResponse.json(
        { success: false, error: "Invalid YouTube URL or Video ID format." },
        { status: 400 }
      );
    }

    const thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    let title = "";
    let author = "";

    // Attempt fetching video info via YouTube oEmbed API
    try {
      const oembedRes = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
        { next: { revalidate: 3600 } }
      );
      if (oembedRes.ok) {
        const data = await oembedRes.json();
        title = data.title || "";
        author = data.author_name || "";
      }
    } catch (err) {
      console.warn("oEmbed fetch failed, using fallback:", err.message);
    }

    return NextResponse.json({
      success: true,
      videoId,
      title,
      author,
      thumbnail,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch YouTube details" },
      { status: 500 }
    );
  }
}

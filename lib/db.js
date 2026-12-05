import fs from "fs";
import path from "path";
import { SONGS_DATA } from "./songsData";

// L-4 defense-in-depth: ids/statuses reaching Mongo are validated here too,
// so even a future route that forgets to validate cannot pass a query
// operator object (e.g. {"$ne": ""}) into a filter.
const VALID_REQUEST_STATUSES = ["pending", "approved", "rejected", "done"];

function assertValidId(id, label = "id") {
  if (typeof id !== "string" || id.trim().length === 0) {
    throw new Error(`Invalid ${label}: expected a non-empty string.`);
  }
}

function assertValidStatus(status) {
  if (!VALID_REQUEST_STATUSES.includes(status)) {
    throw new Error(
      `Invalid status: expected one of ${VALID_REQUEST_STATUSES.join(", ")}.`
    );
  }
}

// MongoDB client singleton
let cachedMongoClient = null;
let cachedDb = null;

async function getMongoDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (cachedDb) return cachedDb;

  try {
    const { MongoClient } = await import("mongodb");
    if (!cachedMongoClient) {
      cachedMongoClient = new MongoClient(uri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      });
      await cachedMongoClient.connect();
    }
    const dbName = process.env.MONGODB_DB_NAME || "lonely";
    cachedDb = cachedMongoClient.db(dbName);

    // Auto-seed initial songs if collection is empty
    const songsCol = cachedDb.collection("songs");
    const count = await songsCol.countDocuments();
    if (count === 0) {
      const seedSongs = SONGS_DATA.map((s) => ({
        id: s.id,
        englishTitle: s.englishTitle,
        artist: s.artist,
        videoId: s.videoId,
        duration: s.duration,
        thumbnail: s.thumbnail,
      }));
      await songsCol.insertMany(seedSongs);
    }

    return cachedDb;
  } catch (error) {
    console.error("MongoDB connection error, falling back to local storage:", error.message);
    return null;
  }
}

// Local JSON File Fallbacks
const songsFilePath = path.join(process.cwd(), "data", "songs.json");
const requestsFilePath = path.join(process.cwd(), "data", "requests.json");

function readJsonFile(filePath, defaultData = []) {
  try {
    if (!fs.existsSync(filePath)) {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), "utf8");
      return defaultData;
    }
    const content = fs.readFileSync(filePath, "utf8");
    return JSON.parse(content || "[]");
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return defaultData;
  }
}

function writeJsonFile(filePath, data) {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
    return false;
  }
}

// ============================================================================
// SONGS METHODS
// ============================================================================

export async function getAllSongs() {
  const mongo = await getMongoDb();
  if (mongo) {
    try {
      const songs = await mongo
        .collection("songs")
        .find({}, { projection: { _id: 0 } })
        .toArray();
      if (songs.length > 0) return songs;
    } catch (e) {
      console.error("Mongo fetch error:", e);
    }
  }

  // Fallback to local songs.json or SONGS_DATA
  return readJsonFile(songsFilePath, SONGS_DATA);
}

export async function addSong(songData) {
  const mongo = await getMongoDb();
  const allSongs = await getAllSongs();

  // If custom ID provided, format / use it; otherwise generate sequential ID
  if (songData.id !== undefined) assertValidId(songData.id, "song id");
  let songId = songData.id?.trim();
  if (!songId) {
    const maxIdNum = allSongs.reduce((max, s) => {
      const num = parseInt(s.id, 10);
      return !isNaN(num) && num > max ? num : max;
    }, 0);
    songId = String(maxIdNum + 1).padStart(3, "0");
  }

  const newSong = {
    id: songId,
    englishTitle: songData.englishTitle?.trim() || "Untitled Song",
    artist: songData.artist?.trim() || "Unknown Artist",
    videoId: songData.videoId?.trim(),
    duration: parseInt(songData.duration, 10) || 240,
    thumbnail:
      songData.thumbnail?.trim() ||
      `https://i.ytimg.com/vi/${songData.videoId?.trim()}/hqdefault.jpg`,
  };

  if (mongo) {
    try {
      // Upsert by id
      await mongo
        .collection("songs")
        .updateOne({ id: songId }, { $set: newSong }, { upsert: true });
      return newSong;
    } catch (e) {
      console.error("Mongo addSong error:", e);
    }
  }

  // Local JSON fallback
  const songs = readJsonFile(songsFilePath, SONGS_DATA);
  const existingIdx = songs.findIndex((s) => s.id === songId);
  if (existingIdx !== -1) {
    songs[existingIdx] = newSong;
  } else {
    songs.push(newSong);
  }
  writeJsonFile(songsFilePath, songs);
  return newSong;
}

export async function updateSong(id, songData) {
  assertValidId(id, "song id");
  if (songData.newId !== undefined) assertValidId(songData.newId, "new song id");
  const mongo = await getMongoDb();

  const cleanVideoId = songData.videoId?.trim();
  // L-5: parseInt() can yield NaN (stored NaN breaks JSON serialisation
  // later) — only include duration when it parses to a finite number.
  const parsedDuration =
    songData.duration !== undefined
      ? parseInt(songData.duration, 10)
      : NaN;
  const updateFields = {
    ...(songData.englishTitle !== undefined && { englishTitle: songData.englishTitle.trim() }),
    ...(songData.artist !== undefined && { artist: songData.artist.trim() }),
    ...(cleanVideoId && { videoId: cleanVideoId }),
    ...(Number.isFinite(parsedDuration) && { duration: parsedDuration }),
    ...(songData.thumbnail !== undefined && { thumbnail: songData.thumbnail.trim() }),
    ...(songData.newId && { id: songData.newId.trim() }),
  };

  if (mongo) {
    try {
      const res = await mongo
        .collection("songs")
        .findOneAndUpdate({ id }, { $set: updateFields }, { returnDocument: "after" });
      if (res) return { id: updateFields.id || id, ...res };
    } catch (e) {
      console.error("Mongo updateSong error:", e);
    }
  }

  // Local JSON fallback
  const songs = readJsonFile(songsFilePath, SONGS_DATA);
  const index = songs.findIndex((s) => s.id === id);
  if (index !== -1) {
    songs[index] = {
      ...songs[index],
      ...updateFields,
      id: updateFields.id || songs[index].id,
    };
    writeJsonFile(songsFilePath, songs);
    return songs[index];
  }
  return null;
}

export async function deleteSong(id) {
  assertValidId(id, "song id");
  const mongo = await getMongoDb();
  if (mongo) {
    try {
      await mongo.collection("songs").deleteOne({ id });
      return true;
    } catch (e) {
      console.error("Mongo deleteSong error:", e);
    }
  }

  // Local JSON fallback
  const songs = readJsonFile(songsFilePath, SONGS_DATA);
  const filtered = songs.filter((s) => s.id !== id);
  writeJsonFile(songsFilePath, filtered);
  return true;
}

// ============================================================================
// REQUESTS METHODS
// ============================================================================

export async function getAllRequests() {
  const mongo = await getMongoDb();
  if (mongo) {
    try {
      const reqs = await mongo
        .collection("requests")
        .find({}, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .toArray();
      if (reqs) return reqs;
    } catch (e) {
      console.error("Mongo getAllRequests error:", e);
    }
  }

  // Local JSON fallback
  const reqs = readJsonFile(requestsFilePath, []);
  return [...reqs].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

export async function addRequest(reqData) {
  const mongo = await getMongoDb();
  const newReq = {
    id: `req-${Date.now()}`,
    songName: reqData.songName?.trim() || "Untitled",
    artist: reqData.artist?.trim() || "Unknown",
    senderName: reqData.senderName?.trim() || "Anonymous",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  if (mongo) {
    try {
      await mongo.collection("requests").insertOne({ ...newReq });
      return newReq;
    } catch (e) {
      console.error("Mongo addRequest error:", e);
    }
  }

  // Local JSON fallback
  const reqs = readJsonFile(requestsFilePath, []);
  reqs.unshift(newReq);
  writeJsonFile(requestsFilePath, reqs);
  return newReq;
}

export async function updateRequestStatus(id, status) {
  assertValidId(id, "request id");
  assertValidStatus(status);
  const mongo = await getMongoDb();
  if (mongo) {
    try {
      await mongo.collection("requests").updateOne({ id }, { $set: { status } });
      return true;
    } catch (e) {
      console.error("Mongo updateRequestStatus error:", e);
    }
  }

  // Local JSON fallback
  const reqs = readJsonFile(requestsFilePath, []);
  const idx = reqs.findIndex((r) => r.id === id);
  if (idx !== -1) {
    reqs[idx].status = status;
    writeJsonFile(requestsFilePath, reqs);
    return true;
  }
  return false;
}

export async function deleteRequest(id) {
  assertValidId(id, "request id");
  const mongo = await getMongoDb();
  if (mongo) {
    try {
      await mongo.collection("requests").deleteOne({ id });
      return true;
    } catch (e) {
      console.error("Mongo deleteRequest error:", e);
    }
  }

  // Local JSON fallback
  const reqs = readJsonFile(requestsFilePath, []);
  const filtered = reqs.filter((r) => r.id !== id);
  writeJsonFile(requestsFilePath, filtered);
  return true;
}

export async function getDbStatus() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return { type: "local", message: "Local JSON Storage (Dev Mode)" };
  }
  try {
    const mongo = await getMongoDb();
    if (mongo) {
      return { type: "mongodb", message: "MongoDB Cloud Atlas (Production)" };
    }
  } catch (e) {}
  return { type: "local", message: "Local JSON Storage (Fallback)" };
}

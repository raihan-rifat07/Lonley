<!-- ==================== HEADER ==================== -->

<p align="center">
  <img src="https://raw.githubusercontent.com/raihan-rifat07/Lonley/main/public/images/logo.svg" alt="LONELY Logo" width="110">
</p>

<h1 align="center">LONELY</h1>

<p align="center">
  <strong>Songs for the quiet hours.</strong>
</p>

<p align="center">
  A nostalgia-inspired music archive built with Next.js — a personal place to browse songs, keep one player going across every page, request a song, and manage the archive from an admin dashboard.
</p>

<p align="center">
  <a href="https://github.com/raihan-rifat07/Lonley">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/raihan-rifat07/Lonley?style=for-the-badge&logo=github&label=Stars" alt="Stars">
  <img src="https://img.shields.io/github/forks/raihan-rifat07/Lonley?style=for-the-badge&logo=github&label=Forks" alt="Forks">
  <img src="https://img.shields.io/github/issues/raihan-rifat07/Lonley?style=for-the-badge&label=Issues" alt="Issues">
  <img src="https://img.shields.io/github/last-commit/raihan-rifat07/Lonley?style=for-the-badge&label=Last Commit" alt="Last Commit">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-1e3b2f?style=flat-square" alt="Version">
  <img src="https://img.shields.io/badge/next.js-16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/react-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/mongodb-driver-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/tailwind-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind">
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#api-reference">API Reference</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#configuration">Configuration</a>
</p>

---

<p align="center">
  <img src="docs/banner.png" alt="LONELY banner">
</p>

> **Live demo:** none linked. No deployment URL is recorded anywhere in this repo (`.env.example` only has a `https://your-domain.com` placeholder), so no live demo is claimed here. Deploy it yourself with [Installation](#installation) and the button can come back once a URL answers 200.

---

## Overview

LONELY is a personal music archive built around the idea that music should feel personal. Instead of a complex streaming dashboard, it focuses on atmosphere, simplicity, and an immersive listening experience: a music archive, a custom player, a song request system, and administration in one web app.

| Fact | Detail |
|:---|:---|
| Stack | Next.js 16.3 (App Router), React 19, Tailwind CSS 4, MongoDB driver |
| Playback | YouTube embeds, driven by each song's `videoId` |
| Storage | MongoDB when `MONGODB_URI` is set, local JSON files (`data/songs.json`, `data/requests.json`) otherwise |
| State | Shared player state in React Context, so playback continues across pages |
| Typeface | PP Neue Montreal (local `woff2` files in `public/fonts`) |
| Brand | Deep green `#1E3B2F`, cream `#F4EAD5`, pink `#FF3EA5` — see `components/Logo.js` and `public/og-image.jpg` |

### Project Highlights

| Component | Technology |
|---|---|
| Framework | Next.js 16.3 (App Router) |
| Frontend | React 19, Tailwind CSS 4, Framer Motion, Radix UI |
| Playback | YouTube embeds + shared player context |
| Database | MongoDB driver, with local JSON fallback |
| Admin Auth | Password login, expiring HMAC session tokens (Bearer only) |
| Abuse Guard | Per-IP rate limiting on public song requests |
| Deployment | Self-host (Node.js) — no live deployment recorded yet |

## Screenshots

| Home | Music archive |
|:---:|:---:|
| ![Home](docs/screenshots/HomePage.png) | ![Music archive](docs/screenshots/SongsPage.png) |
| Request a song | Request songs |
| ![Request a song](docs/screenshots/RequestPage.png) | ![Request songs](docs/screenshots/RequestSongs.png) |
| Admin dashboard | |
| ![Admin dashboard](docs/screenshots/AdminDashboard.png) | |

---

## Features

### Music archive

| Feature | Detail |
|:---|:---|
| Browse | The `/songs` archive lists every song in the collection |
| Search | Search through the archive by title or artist |
| Track info | Title, artist, duration, and thumbnail per song |
| Thumbnails | YouTube thumbnails (`i.ytimg.com`) with fallback handling |
| Request from a track | Each song links to the request page |

### Custom music player

| Feature | Detail |
|:---|:---|
| Shared state | Playback state lives in `context/PlayerContext.js`, so the player keeps going across pages |
| Floating player | `components/FloatingPlayer.js` stays visible with current track info and progress |
| Playback controls | Play/pause, next, previous, and seek |
| YouTube playback | Plays the track's YouTube video by ID; a track with no `videoId` reports that it has no video yet |
| Auto-advance | Skips to the next song in the archive when a track ends |
| Duration fallback | A track with no stored duration defaults to 240 seconds |

### Song request system

| Feature | Detail |
|:---|:---|
| Request page | `/request` (also reachable as `/request-a-song`, which re-exports the same page) |
| Form | Song name, artist, and sender name — song name or artist is required |
| Statuses | Requests start as `pending`; the admin approves or rejects them |
| Backend | Stored through `POST /api/requests`, in MongoDB or the local JSON file |
| Rate limiting | Public requests are limited to 10 per minute per IP (429 when exceeded) |

### Administration

| Feature | Detail |
|:---|:---|
| Admin dashboard | `/admin` — songs and requests in one place |
| Auth | Password login (`POST /api/admin/auth`); the session token is a random, expiring (8h) HMAC token, sent only as an `Authorization: Bearer` header — never in a URL |
| Song management | Add, edit, and delete songs through the API (admin-only endpoints) |
| YouTube auto-fetch | Paste a YouTube URL or video ID and the admin fetches title and author via YouTube oEmbed, with the thumbnail derived from the video ID |
| Request review | Filter requests by all, pending, approved, or rejected; approve or reject with one action |
| Counts | Pending request count shown on the dashboard |

### Visual experience

| Feature | Detail |
|:---|:---|
| Direction | Minimal, nostalgia-inspired — "a mixtape for empty rooms" |
| Custom cursor | `components/CustomCursor.js`, with music-themed interactions |
| Motion | Framer Motion transitions, Animate UI components, a shader reveal (`components/ShaderReveal.js`), Three.js background via React Three Fiber and Drei |
| Toasts | Gooey toast notifications (`goey-toast`, `sonner`, `components/GooeyToasterClient.js`, vendored toast lib in `public/vendor/toast/` with the `lib/toast.js` wrapper) |
| Responsive | Flexible layouts and a floating player that adapts to small screens |

---

## Installation

### Requirements

- Node.js, npm, Git
- A MongoDB connection if you want database-backed features

### 1. Clone the Repository

```bash
git clone https://github.com/raihan-rifat07/Lonley.git
cd Lonley
npm install
```

### 2. Configure the Environment

Create `.env.local` in the project root:

```env
MONGODB_URI=
MONGODB_DB_NAME=lonely
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Admin access needs two more variables (no defaults — without them admin auth returns 503 instead of accepting a password):

```env
ADMIN_PASSWORD=<your-admin-password>
ADMIN_JWT_SECRET=<a-long-random-secret>
```

### 3. Start the Development Server

```bash
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build    # production build
npm run start    # start the production server
npm run lint     # eslint
```

---

## API Reference

Base URL is your own deployment, for example `http://localhost:3000`. All responses are JSON with a `success` boolean.

### Songs — `/api/songs`

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/api/songs` | List all songs |
| POST | `/api/songs` | Create a song (admin only) |
| PUT | `/api/songs` | Update a song, including its id (admin only) |
| DELETE | `/api/songs` | Delete a song (admin only) |

Admin-only endpoints require an `Authorization: Bearer <token>` header from `POST /api/admin/auth`. Unauthenticated callers get 401 before any write.

Song object:

```json
{
  "id": "song-01",
  "englishTitle": "Song title",
  "artist": "Artist name",
  "videoId": "dQw4w9WgXcQ",
  "duration": 240,
  "thumbnail": "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
}
```

```bash
# List songs
curl http://localhost:3000/api/songs

# Add a song (videoId and englishTitle are required)
curl -X POST http://localhost:3000/api/songs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"englishTitle": "Song title", "artist": "Artist name", "videoId": "dQw4w9WgXcQ", "duration": 240}'

# Update a song
curl -X PUT http://localhost:3000/api/songs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"id": "song-01", "englishTitle": "New title"}'

# Delete a song
curl -X DELETE http://localhost:3000/api/songs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"id": "song-01"}'
```

Error responses use HTTP 400 for a missing required field and 500 for a failed operation, both as `{ "success": false, "error": "<message>" }`.

### Requests — `/api/requests`

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/api/requests` | List all requests |
| POST | `/api/requests` | Submit a song request (public, rate-limited: 10/min per IP) |
| PATCH | `/api/requests` | Update a request's status (admin only) |
| DELETE | `/api/requests` | Delete a request (admin only) |

```bash
# Submit a request (songName or artist is required)
curl -X POST http://localhost:3000/api/requests \
  -H "Content-Type: application/json" \
  -d '{"songName": "Song title", "artist": "Artist name", "senderName": "Raihan"}'

# Approve a request
curl -X PATCH http://localhost:3000/api/requests \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"id": "req-01", "status": "approved"}'
```

Request statuses are `pending`, `approved`, and `rejected`. New requests are created as `pending`.

### YouTube metadata — `/api/youtube-meta`

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/api/youtube-meta?url=<youtube-url-or-id>` | Resolve a YouTube URL or 11-character video ID to title, author, and thumbnail |

Accepts `url`, `videoId`, or `q` as the query parameter. It handles `youtube.com/watch?v=`, `/embed/`, `/shorts/`, and `youtu.be` links, plus a bare 11-character ID.

```bash
curl "http://localhost:3000/api/youtube-meta?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ"
```

```json
{
  "success": true,
  "videoId": "dQw4w9WgXcQ",
  "title": "Video title",
  "author": "Channel name",
  "thumbnail": "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
}
```

Title and author come from YouTube's oEmbed endpoint (cached for one hour); if that fetch fails, the response still returns the video ID and thumbnail with empty title and author. A missing or malformed input returns 400.

### Admin auth — `/api/admin/auth`

| Method | Endpoint | Description |
|:---|:---|:---|
| POST | `/api/admin/auth` | Authenticate with the admin password, returns a session token |
| GET | `/api/admin/auth` | Verify an existing session token (via `Authorization: Bearer` header only) |

```bash
# Log in (set ADMIN_PASSWORD in the environment first)
curl -X POST http://localhost:3000/api/admin/auth \
  -H "Content-Type: application/json" \
  -d '{"password": "<admin-password>"}'

# Verify
curl "http://localhost:3000/api/admin/auth" \
  -H "Authorization: Bearer <token>"
```

Tokens are random, expiring (8 hours) HMAC-SHA256 session tokens. They are never accepted from a URL query string — only from the `Authorization: Bearer` header — so they never land in server logs, browser history, or Referer headers. A wrong password returns 401 with `{ "success": false, "error": "Invalid password. Access denied." }`. A missing token on verify returns 401 with `{ "success": false, "authenticated": false }`.

That is 11 endpoints: 4 songs, 4 requests, 1 YouTube metadata, 2 admin auth.

---

## Architecture

### High-level

```mermaid
flowchart TD
    A[Next.js application] --> B[Pages: home, songs, request, admin]
    A --> C[Shared layout]
    B --> D[Reusable components]
    C --> D
    D --> E[Player context]
    E --> F[Floating player]
    E --> G[Music archive]
    B --> H[API routes]
    H --> I[MongoDB or local JSON]
    B --> J[Song request interface]
```

### Player state

```mermaid
flowchart TD
    A[User interaction] --> B[Player context]
    B --> C[Current track]
    B --> D[Playback state]
    B --> E[Track progress]
    B --> F[Song collection]
    C --> G[Floating player]
    D --> G
    E --> G
```

### Data flow

```mermaid
flowchart TD
    A[Visitor] --> B[Homepage]
    B --> C[Music archive]
    B --> D[Song request]
    C --> E[Track selection]
    E --> F[Player context]
    F --> G[Floating player]
    D --> H[Request API]
    H --> I[Database or JSON file]
    J[Administrator] --> K[Admin interface]
    K --> L[Management API]
    L --> I
```

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16.3 | App Router framework |
| React 19 | UI |
| Tailwind CSS 4 | Styling |
| MongoDB driver | Database (with local JSON fallback) |
| YouTube embeds / oEmbed | Playback and metadata |
| Radix UI | UI primitives (`components/ui`) |
| Framer Motion / Motion | Transitions |
| Three.js (React Three Fiber + Drei) | Background effects |

## Project Structure

```text
Lonley/
├── app/
│   ├── page.js                Home
│   ├── layout.js              Shared layout, metadata, OG tags
│   ├── globals.css            Tailwind + theme
│   ├── songs/page.js          Music archive
│   ├── request/page.js        Song request form
│   ├── request-a-song/page.js Re-export of the request page
│   ├── admin/page.js          Admin dashboard
│   └── api/
│       ├── songs/route.js         GET, POST, PUT, DELETE
│       ├── requests/route.js      GET, POST, PATCH, DELETE
│       ├── youtube-meta/route.js  GET
│       └── admin/auth/route.js    POST, GET
├── components/
│   ├── Logo.js                Crescent-moon brand mark
│   ├── FloatingPlayer.js      Persistent player
│   ├── CustomCursor.js        Custom animated cursor
│   ├── ShaderReveal.js        Shader reveal effect
│   ├── GooeyToasterClient.js  Toast notifications
│   ├── AdminSearchTabs.js     Admin search tabs
│   └── ui/                    Radix UI primitives (accordion, dialog,
│                              dropdown, tabs, tooltip, ...)
├── context/
│   └── PlayerContext.js       Shared playback state
├── lib/
│   ├── db.js                  MongoDB client + JSON file fallback
│   ├── songsData.js           Seed song list
│   ├── toast.js               Toast helper (vendored toast lib wrapper)
│   ├── adminAuth.js           Admin tokens, password check, Bearer guard
│   ├── rateLimit.js           Per-IP rate limiter for public endpoints
│   └── utils.js
├── data/
│   ├── songs.json             Local song store (fallback)
│   └── requests.json          Local request store (fallback)
├── public/
│   ├── logo.svg               App icon mark (unused, kept)
│   ├── og-image.jpg           Social preview (1200x630)
│   ├── images/bg.webp         Background texture
│   ├── images/logo.svg        Logo used by the layout + README header
│   ├── fonts/                 PP Neue Montreal woff2
│   └── vendor/
│       ├── toast/             Vendored vanilla toast lib (JS + CSS)
│       └── gooey-search-tabs/ Vendored gooey search tabs lib
├── docs/
│   ├── banner.png             README hero banner
│   └── screenshots/           HomePage, SongsPage, RequestPage,
│                              RequestSongs, AdminDashboard
├── next.config.mjs            React Compiler on; remote image
│                              patterns for Unsplash and YouTube
└── package.json
```

---

## Configuration

| Variable | Description |
|:---|:---|
| `MONGODB_URI` | MongoDB connection string. Empty means local JSON files are used |
| `MONGODB_DB_NAME` | MongoDB database name (default `lonely`) |
| `NEXT_PUBLIC_SITE_URL` | Public application URL, used for metadata |
| `ADMIN_PASSWORD` | Admin login password — set this in the environment; do not rely on any default |
| `ADMIN_JWT_SECRET` | Secret used to derive admin session tokens — set this in the environment |

Keep sensitive credentials on the server side. Only variables intentionally designed for public exposure should use the `NEXT_PUBLIC_` prefix. Never commit `.env.local`.

---

## Technical Internals

| Area | How it works |
|:---|:---|
| Storage | `lib/db.js` keeps a MongoDB client singleton (pool size 10, 5 s server-selection timeout). When `MONGODB_URI` is set it uses the `songs` and `requests` collections; otherwise it reads and writes `data/songs.json` and `data/requests.json` |
| Seeding | On first connect, an empty `songs` collection is seeded from `SONGS_DATA` in `lib/songsData.js` |
| Playback | The player context drives a YouTube player by `videoId`, with play/pause, next, previous, and seek; when a track ends it advances to the next song in the archive |
| YouTube metadata | The video ID is extracted from URLs or a bare ID, the thumbnail is `https://i.ytimg.com/vi/<id>/hqdefault.jpg`, and title/author come from YouTube oEmbed with a one-hour revalidation |
| Admin auth | `POST /api/admin/auth` compares the submitted password with `ADMIN_PASSWORD` (constant-time comparison) and returns a random, expiring (8h) HMAC-SHA256 session token; `GET /api/admin/auth` verifies it from the `Authorization: Bearer` header only. If the secrets are not configured, admin checks return 503 (fail-closed) |
| Rate limiting | `POST /api/requests` is limited to 10 requests per minute per IP (`lib/rateLimit.js`, in-memory fixed window); over the limit returns 429 |
| Input validation | Song/request ids and statuses are validated as non-empty strings / known values in the routes and again in `lib/db.js`, so a JSON object can never become a MongoDB query operator; a non-finite duration is dropped instead of stored |
| Images | `next.config.mjs` allows remote images from `images.unsplash.com`, `img.youtube.com`, and `i.ytimg.com`; React Compiler is enabled |
| UI kit | Radix UI primitives under `components/ui`, styled with Tailwind 4 |

---

## Limits and Honest Notes

| Limit | Detail |
|:---|:---|
| Ships with an empty archive | `SONGS_DATA` in `lib/songsData.js` is empty and `data/songs.json` is empty, so a fresh install shows no songs until the admin adds some |
| No verified live deployment | No deployment URL is recorded in the repo; verify your own deploy before sharing a demo link |
| MongoDB is optional but lossy without it | With no `MONGODB_URI`, songs and requests live in JSON files under `data/`; those files are part of the repo checkout, so treat them as local-only state |
| Playback needs YouTube | Songs are YouTube embeds — a track without a `videoId` cannot play, and playback depends on YouTube being reachable |
| Admin auth is password-only | One shared password, one session token, no roles; tokens expire after 8 hours and are Bearer-only. Set `ADMIN_PASSWORD` and `ADMIN_JWT_SECRET` in the environment |
| No license file | No `LICENSE` file is in the repo; see [License](#license) |
| No tests | There is no test script or test suite in `package.json` |
| Preview GIF | The old README referenced `docs/screenshots/README-Preview.gif`; that file does not exist in the repo, so it is not shown here |

### Responsible Use

Songs are played through YouTube embeds, so playback follows YouTube's terms — this archive is a personal collection, not a re-hosting service. Validate user-submitted requests on the server (the API already requires a song name or artist), protect the admin area with a strong password set via the environment, and never expose database credentials through a `NEXT_PUBLIC_` variable.

---

## Changelog

### 0.1.1

- Admin auth hardening: random, expiring (8h) HMAC session tokens instead of a deterministic token; tokens accepted only via `Authorization: Bearer` header, never in a URL; constant-time password comparison; fail-closed 503 when secrets are not configured
- Song write endpoints (`POST`/`PUT`/`DELETE /api/songs`) and request review endpoints (`PATCH`/`DELETE /api/requests`) are now admin-only
- Public song requests rate-limited to 10 per minute per IP (429 when exceeded)
- Id/status validation in the routes and the data layer, so objects can never become MongoDB query operators
- Toast files renamed to clean names (`lib/sileo.js` → `lib/toast.js`, `public/vendor/sileo/` → `public/vendor/toast/`)

### 0.1.0

Initial version in this repo: Next.js music archive with the floating YouTube player, song requests with approve/reject review, admin dashboard with YouTube auto-fetch, MongoDB with a local JSON fallback, and the LONELY visual direction (custom cursor, shader reveal, gooey toasts).

---

## Roadmap

- [ ] Expand the music archive
- [ ] Improve music discovery and filtering
- [ ] Refine playback interactions
- [ ] Enhance the mobile listening experience
- [ ] Improve interface transitions
- [ ] Continue refining administration tools
- [ ] Improve application performance
- [ ] Improve accessibility and usability

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Test the application locally
5. Submit a pull request with a clear description of your changes

For bug reports, include reproduction steps, expected behavior, actual behavior, and screenshots where applicable.

Before submitting, verify:

- [ ] The development server starts successfully
- [ ] The homepage renders correctly
- [ ] The music archive loads
- [ ] Search works
- [ ] Player interactions work correctly
- [ ] Song thumbnails display correctly
- [ ] Song requests are handled correctly
- [ ] Database-dependent functionality works
- [ ] Responsive layouts are usable
- [ ] The production build completes successfully

---

## Security

- Never commit `.env.local`
- Keep database credentials private
- Use strong administrative credentials and secrets — set `ADMIN_PASSWORD` and `ADMIN_JWT_SECRET` in the environment
- Validate user-submitted information on the server
- Protect administrative operations
- Avoid exposing private information through public APIs
- Review dependencies and update them when necessary

---

## License

No license has currently been specified for this repository. All rights remain with their respective owners unless a license is added.

---

<p align="center">
  <em>Some songs never really leave.</em>
</p>

<p align="center">
  <strong>LONELY</strong>
  <br>
  Songs for the quiet hours.
</p>

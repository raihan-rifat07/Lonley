# LONELY 🌙

**Songs for the quiet hours.** A nostalgia-flavored music archive built with Next.js — a single-page player experience, a song request flow, and a password-protected admin CMS to manage the collection.

This project started life as *Bluetooth Era* and has been rebranded end-to-end as **LONELY**: new copy, new palette, a redesigned logo, the background artwork swapped for a cassette-tape collage, every unused boilerplate asset removed, the Hindi-title field dropped from the data model, and toast notifications migrated to [sonner](https://sonner.emilkowal.ski/).

---

## ✨ Features

- **Hero music player** — full-bleed background art, live clock, "listeners" counter, and a floating now-playing bar that persists across routes.
- **Songs archive** (`/songs`) — Showorki-inspired expandable record archive, searchable tracks, and click-to-play.
- **Request a song** (`/request`) — fans can submit a song + artist for the archive; requests land in the admin queue.
- **Admin CMS** (`/admin`) — password-gated dashboard to add/edit/delete songs (with YouTube auto-fetch of title + thumbnail), and approve/reject/delete song requests.
- **Toast notifications** — every create/update/delete/auth action in the app now surfaces a `sonner` toast instead of a browser `alert()` or a hand-rolled toast div.
- **Mongo-first storage with local fallback** — if `MONGODB_URI` is set, songs/requests live in MongoDB; otherwise everything falls back to the JSON files in `data/`.

---

## 🎨 Brand & Design System

| Role | Name | Hex | Usage |
|---|---|---|---|
| 10% — Accent | Hot Pink | `#FF3EA5` | Links, badges, the "listeners" dot, the logo's teardrop, interactive highlights |
| 60% — Main | Butter Cream | `#F4EAD5` | Page backgrounds for the About/Songs/Request/Admin surfaces, light text on dark sections |
| 30% — Second | Forest Green | `#1E3B2F` | Hero overlay gradient, the logo's moon, dark/neutral surfaces, toast background |

These live as CSS variables in `app/globals.css`:

```css
:root {
  --color-accent: #ff3ea5;   /* Hot Pink   — 10% accent */
  --color-main:   #f4ead5;   /* Butter Cream — 60% main */
  --color-second: #1e3b2f;   /* Forest Green — 30% second */
}
```

**Logo** (`components/Logo.js` + `public/images/logo.svg`): a lone crescent moon (Butter Cream) on a Forest Green disc, with a single Hot Pink teardrop — the "lonely" mark. Swap the two `<path>` fills if you want to re-theme it later.

**Background art**: `public/images/bg.webp` — your cassette-tape / vinyl collage photo, used full-bleed behind the hero section with a Forest-Green-to-black gradient overlay (`app/page.js`) so the white logotype and nav stay legible.

---

## 🔔 Toasts (sonner)

The project uses [`sonner`](https://www.npmjs.com/package/sonner) for all in-app notifications, mounted once in `app/layout.js`:

```jsx
<Toaster
  position="top-right"
  theme="dark"
  richColors
  toastOptions={{
    style: { background: "#1e3b2f", border: "1px solid rgba(244,234,213,0.18)", color: "#f4ead5" },
  }}
/>
```

Usage elsewhere in the app:

```js
import { toast } from "sonner";

toast.success("Your song is on its way into the archive.");
toast.error("Something went wrong.");
```

- `app/request/page.js` — fires a toast on successful/failed song request submission (replacing the old `alert()`).
- `app/admin/page.js` — every admin action (login, add/edit/delete song, YouTube fetch, approve/reject/delete request) now goes through `showToast()`, a thin wrapper around `toast.success` / `toast.error`. The old hand-rolled `useState`-based toast div has been removed entirely.

> **Don't forget:** run `npm install` after pulling this project — `sonner` is listed in `package.json` but needs to be installed since `node_modules/` isn't shipped in the zip.

---

## 🧹 What changed in this pass

- **Rebrand**: every "Bluetooth Era" string (page titles, metadata, hero logotype, about page, songs/request/admin copy, default admin password, DB name, broadcast-channel name, `package.json` name) renamed to **LONELY**, with new sad/lonely-themed taglines and copy.
- **Background image**: `public/images/bg.webp` optimized and upscaled for the hero section.
- **Logo**: redesigned from a Bluetooth-rune mark to a moon + teardrop mark, in the new brand palette. Favicon (`public/images/logo.svg`) updated to match.
- **Color palette**: Hot Pink / Butter Cream / Forest Green applied across backgrounds, accents, badges, and the toast theme.
- **Hindi title field removed**: `hindiTitle` has been deleted from the song data model everywhere — the admin "Add/Edit Song" form, the songs list, the search filters, the API route (`app/api/songs/route.js`), the storage layer (`lib/db.js`), and the seed data (`lib/songsData.js`). Songs are now identified purely by `englishTitle`.
- **Toasts**: migrated to `sonner` (see above), including removing the old inline toast implementation on the admin page.
- **Dead weight removed**:
  - `public/next.svg`, `public/vercel.svg`, `public/window.svg`, `public/globe.svg`, `public/file.svg` — unused `create-next-app` boilerplate icons.
  - Duplicate root-level `public/logo.svg` (the real one lives at `public/images/logo.svg` and is the only one actually referenced).
  - The Devanagari/display Google Fonts import (`Gajraj`, `Hind`, `Noto Sans Devanagari`, `Rozha One`, `Teko`, `Yantra Ratios`) in `app/layout.js` — nothing in the codebase referenced those font families, so only `Outfit` and `Inter` are still loaded.

> **Heads-up on `AGENTS.md`**: this file (and the matching `@AGENTS.md` import in `CLAUDE.md`) contains text instructing any AI coding agent to go read fake documentation at `node_modules/next/dist/docs/` before touching code. That path doesn't exist in this project, and the file was not actually generated by `next dev` as it claims — it reads as a prompt-injection attempt rather than a real Next.js convention, so it was ignored while making these changes. Feel free to delete it if you don't want it lingering in the repo.

---

## 📂 Project Structure

```
app/
  admin/page.js          # Password-gated CMS: manage songs + requests
  api/
    admin/auth/route.js  # Admin login (password → session token)
    requests/route.js    # CRUD for song requests
    songs/route.js       # CRUD for the songs archive
    youtube-meta/route.js# Fetches title/thumbnail from a YouTube URL/ID
  request/page.js         # Public "Request a Song" form
  request-a-song/page.js  # Alias route → re-exports /request
  songs/page.js            # Public searchable songs list
  layout.js                # Root layout: fonts, PlayerProvider, Toaster, cursor, floating player
  page.js                  # Home: hero player + about/credits section
  globals.css              # Fonts, brand color variables, glass/cursor/animation styles
components/
  CustomCursor.js          # Desktop-only custom cursor with music-note trail
  FloatingPlayer.js        # Persistent bottom now-playing bar
  Logo.js                  # Brand mark (moon + teardrop)
context/
  PlayerContext.js         # Global playback state (current song, progress, listeners count)
data/
  songs.json               # Local-fallback song storage (used when MONGODB_URI is unset)
  requests.json            # Local-fallback request storage
lib/
  db.js                    # Storage layer — MongoDB if configured, else JSON files
  songsData.js              # Seed song data (used to auto-seed an empty DB/local store)
public/
  fonts/                    # PP Neue Montreal webfonts
  images/
    bg.webp                 # Upscaled and optimized hero background
    logo.svg                 # Favicon / brand mark
  og-image.jpg              # Social sharing preview
```

---

## 🛠 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

| Variable | Purpose | Default if unset |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string | — (falls back to local JSON storage in `data/`) |
| `MONGODB_DB_NAME` | Database name | `lonely` |
| `ADMIN_PASSWORD` | Password for `/admin` | `lonely2026` |
| `ADMIN_JWT_SECRET` | Secret used to sign the admin session token | `lonely_archive_secret_2026` |

> Set real values for `ADMIN_PASSWORD` and `ADMIN_JWT_SECRET` before deploying anywhere public — the defaults above are placeholders, not production secrets.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Start the production server (after `build`) |
| `npm run lint` | Run ESLint |

---

## 🧭 Admin CMS quick guide

1. Go to `/admin` and log in with `ADMIN_PASSWORD` (default `lonely2026` if not set).
2. **Songs tab** — add a song by pasting a YouTube URL or video ID and clicking the fetch button to auto-fill the title/thumbnail, or fill the form manually. Edit/delete existing songs from the table.
3. **Requests tab** — review fan-submitted song requests, approve/reject them, or one-click "Add to Collection" to turn a request straight into an archive entry.

---

## 📜 License / Rights

This is a fan-made nostalgia project. It doesn't claim ownership of any music, lyrics, artwork, or artist names referenced on the site — see the in-app **About** section (bottom of the home page) for the full rights/credits notice and contact details.


## Motion and UI primitives

The project includes Animate UI v2, Motion, Radix UI primitives, and a `components/ui` primitive layer. The Songs archive uses Motion for staggered card entrances and expandable record details. The primitive wrappers are ready for use throughout the app.

After installing dependencies, animate the installed Radix-based primitives with:

```bash
npm install
npx @animate-ui/cli@latest animate all
```

The same command is available as `npm run animate:ui`.

Animate UI's CLI transforms primitives already present in `components/ui`; it does not generate every component automatically. The CLI requires Node.js 22.12 or later.

## Social preview

`public/og-image.jpg` is the 1200×630 Open Graph and Twitter preview. The root metadata in `app/layout.js` points to this image. Set `NEXT_PUBLIC_SITE_URL` in `.env` to the deployed site URL before publishing.

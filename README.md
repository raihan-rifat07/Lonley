# LONELY 🌙

### Songs for the quiet hours.

A nostalgia-inspired music archive built for discovering, collecting, and listening to music in a calm, immersive environment.

LONELY is a personal music experience built with **Next.js**, featuring a custom audio player, music archive, song requests, and an atmospheric interface designed around the feeling of late-night listening.

<p align="center">
  <img src="docs/screenshots/HomePage.png" alt="LONELY Homepage" width="100%" />
</p>

<p align="center">
  <strong>A quieter place for the songs that stay.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-Framework-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-UI-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Status-Active-success" alt="Project Status" />
</p>

---

## ✨ Overview

LONELY is more than a basic music player. It is an attempt to create a personal digital archive where music, nostalgia, and minimal visual design come together.

The experience focuses on:

- A distraction-free listening environment.
- A curated archive of songs.
- A custom playback experience.
- A simple way to request music.
- An atmospheric interface with interactive details.

## 🎧 Features

### Music Experience
- Custom music player interface.
- Song archive and browsing experience.
- Song search functionality.
- Track information and thumbnail display.
- Floating player interface.
- Playback state managed through React Context.

### Song Requests
- Dedicated song request experience.
- Request submission interface.
- Backend integration for handling requests.

### Admin & Data
- Dedicated admin interface.
- MongoDB integration for persistent data.
- Local song data support.
- API-based data handling.

### Visual Experience
- Minimal, nostalgia-inspired design.
- Custom animated cursor with music-themed effects.
- Motion-driven interactions.
- Gooey toast notifications.
- Responsive interface.
- Interactive visual details.

## 📸 Screenshots

### Homepage

<img src="docs/screenshots/HomePage.png" alt="LONELY Homepage" width="100%" />

### Music Archive

<!-- Add SongsPage.png to docs/screenshots/ when available -->

<img src="docs/screenshots/SongsPage.png" alt="LONELY Music Archive" width="100%" />

### Music Player

<!-- Add Player.png to docs/screenshots/ when available -->

<img src="docs/screenshots/Player.png" alt="LONELY Music Player" width="100%" />

### Song Request

<!-- Add RequestPage.png to docs/screenshots/ when available -->

<img src="docs/screenshots/RequestPage.png" alt="LONELY Song Request" width="100%" />

### Mobile Experience

<!-- Add Mobile.png to docs/screenshots/ when available -->

<img src="docs/screenshots/Mobile.png" alt="LONELY Mobile Experience" width="420" />

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| JavaScript | Application logic |
| CSS | Styling and animations |
| MongoDB | Persistent data storage |
| Motion | Interface animations |
| Three.js / React Three Fiber | Interactive visual effects |
| Animate UI | UI animation components |
| Gooey Toast | Notification experience |

## 🏗️ Project Structure

```text
Lonley/
│
├── app/
│   ├── api/
│   ├── admin/
│   ├── songs/
│   ├── request/
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── CustomCursor.js
│   ├── FloatingPlayer.js
│   ├── GooeyToasterClient.js
│   └── ...
│
├── context/
│   └── PlayerContext.js
│
├── lib/
│   ├── songsData.js
│   └── ...
│
├── public/
│
├── docs/
│   └── screenshots/
│
├── package.json
└── README.md
```

*The structure above is a high-level overview; individual files may vary as the project evolves.*

## 🚀 Getting Started

Follow these steps to run LONELY locally.

### 1. Clone the repository

```bash
git clone https://github.com/raihan-rifat07/Lonley.git
```

### 2. Navigate to the project

```bash
cd Lonley
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB_NAME=lonely
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Add other environment variables required by your local configuration. Never commit real credentials or secrets.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |

## 🧠 Architecture

LONELY uses a component-based architecture with shared player state.

```mermaid
flowchart TD
    A[Next.js Application] --> B[Pages and Layout]
    B --> C[React Components]
    C --> D[Player Context]
    D --> E[Music Player]
    D --> F[Song Archive]
    B --> G[API Routes]
    G --> H[MongoDB]
```

### Player State

The shared player context helps coordinate playback-related state across the application.

```mermaid
flowchart TD
    A[User Interaction] --> B[Player Context]
    B --> C[Current Track]
    B --> D[Playback State]
    B --> E[Track Progress]
    C --> F[Floating Player]
    D --> F
    E --> F
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB_NAME` | Database name |
| `NEXT_PUBLIC_SITE_URL` | Public application URL |

Keep private keys and database credentials in environment variables. Do not expose secrets through client-side code.

## 🖼️ Adding Screenshots

To add more screenshots to this README:

1. Create the folder `docs/screenshots/`.
2. Capture your application screenshots.
3. Save them using descriptive filenames.
4. Reference each image using a relative path.

Example:

```md
![Homepage](docs/screenshots/HomePage.png)
![Music Archive](docs/screenshots/SongsPage.png)
![Music Player](docs/screenshots/Player.png)
```

GitHub will automatically display these images when the files are committed.

## 🌐 Deployment

LONELY can be deployed to a platform that supports Next.js applications.

General deployment workflow:

1. Push the project to GitHub.
2. Connect the repository to your hosting provider.
3. Configure the required environment variables.
4. Build and deploy the application.
5. Verify database connectivity and application routes.

Make sure your production environment variables are configured before deployment.

## 🔒 Security Notes

- Never commit `.env.local`.
- Keep MongoDB credentials private.
- Use strong, unique admin credentials and secrets.
- Validate user-submitted data on the server.
- Avoid exposing private admin information through public APIs.

## 🗺️ Roadmap

- [ ] Expand the music archive.
- [ ] Improve music discovery and filtering.
- [ ] Refine playback interactions.
- [ ] Improve mobile listening experience.
- [ ] Add more visual polish and transitions.
- [ ] Continue improving admin and data management.

## 🤝 Contributing

Suggestions, bug reports, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes locally.
5. Open a pull request with a clear description.

## 📄 License

No license has currently been specified for this repository. All rights remain with their respective owners unless otherwise stated.

---

<p align="center">
  Made with care, music, and a little nostalgia. 🌙
</p>

<p align="center">
  <strong>LONELY — Songs for the quiet hours.</strong>
</p>

# LONELY

**Songs for the quiet hours.**

A nostalgia-inspired music archive built with Next.js, designed to bring music, memories, and thoughtful interaction together in a minimal digital listening experience.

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
  <img src="https://img.shields.io/badge/Responsive-Design-blue" alt="Responsive Design" />
</p>

---

## Table of Contents

- [Overview](#overview)
- [Project Goals](#project-goals)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Available Scripts](#available-scripts)
- [Application Modules](#application-modules)
- [Data Management](#data-management)
- [Design Philosophy](#design-philosophy)
- [Responsive Experience](#responsive-experience)
- [Development Guidelines](#development-guidelines)
- [Production Build](#production-build)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

---

## Overview

LONELY is a personal music archive built around the idea that music should feel personal.

The project explores a different approach to the traditional music streaming interface. Instead of prioritizing complex dashboards and unnecessary visual elements, LONELY focuses on atmosphere, simplicity, and an immersive listening experience.

The application brings together a music archive, custom player interface, song request system, and administrative functionality in a unified web experience.

Built with Next.js and React, the project combines reusable components, shared application state, interactive animations, and database integration.

## Project Goals

The primary goal of LONELY is to create a personal digital space for discovering and revisiting music.

The project focuses on:

- Creating an intimate and distraction-free listening environment.
- Building a distinctive visual identity.
- Providing a simple music discovery experience.
- Maintaining consistent playback controls across pages.
- Supporting song requests through a dedicated interface.
- Keeping the application architecture modular and maintainable.
- Delivering a responsive experience across devices.

## Features

### Music Archive

A dedicated environment for browsing and discovering available songs.

- Browse the available music collection.
- Search through the archive.
- Display track information.
- Show song thumbnails.
- Organize music through a dedicated archive interface.

### Custom Music Player

A shared listening experience built around application-level player state.

- Custom player interface.
- Shared playback state using React Context.
- Floating player component.
- Current track information.
- Playback progress representation.
- Coordinated player state across application components.

### Song Request System

A dedicated interface that allows visitors to submit music requests.

- Separate song request page.
- User-friendly request form.
- Backend integration for handling submissions.
- Application data integration.

### Administration

A dedicated administrative interface for supported management operations.

- Separate administration area.
- API-based data operations.
- MongoDB integration.
- Centralized application management interface.

### Visual Experience

The interface is designed to create a distinctive atmosphere.

- Minimal, nostalgia-inspired visual direction.
- Custom animated cursor.
- Music-themed cursor interactions.
- Motion-based interface transitions.
- Gooey toast notifications.
- Interactive visual effects.
- Responsive layouts.

## Screenshots

The following screenshots showcase the different areas of the application.

### Homepage

<p align="center">
  <img src="docs/screenshots/HomePage.png" alt="LONELY Homepage" width="100%" />
</p>

### Song Request

<p align="center">
  <img src="docs/screenshots/RequestPage.png" alt="LONELY Song Request Page" width="100%" />
</p>

<!-- Uncomment these sections after adding the corresponding screenshot files.

### Music Archive

<p align="center">
  <img src="docs/screenshots/SongsPage.png" alt="LONELY Music Archive" width="100%" />
</p>

### Music Player

<p align="center">
  <img src="docs/screenshots/Player.png" alt="LONELY Music Player" width="100%" />
</p>

### Administration Dashboard

<p align="center">
  <img src="docs/screenshots/AdminDashboard.png" alt="LONELY Admin Dashboard" width="100%" />
</p>

### Mobile Experience

<p align="center">
  <img src="docs/screenshots/Mobile.png" alt="LONELY Mobile Experience" width="380" />
</p>

### Interactive Preview

<p align="center">
  <img src="docs/screenshots/README-Preview.gif" alt="LONELY Interactive Preview" width="100%" />
</p>

-->

## Technology Stack

The application uses a modern JavaScript-based web development stack.

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | Component-based UI |
| JavaScript | Application logic |
| CSS | Styling and presentation |
| MongoDB | Persistent data storage |
| Motion | Interface animations |
| Three.js | Interactive visual effects |
| React Three Fiber | React-based 3D rendering |
| Drei | Three.js utilities |
| Animate UI | UI animation components |
| Gooey Toast | Notification interface |

## Architecture

LONELY follows a component-based architecture with shared application state and server-side API routes.

### High-Level Architecture

```mermaid
flowchart TD
    A[Next.js Application] --> B[Application Pages]
    A --> C[Shared Layout]
    B --> D[Reusable Components]
    C --> D
    D --> E[Player Context]
    E --> F[Music Player]
    E --> G[Music Archive]
    B --> H[API Routes]
    H --> I[MongoDB]
    B --> J[Song Request Interface]
```

### Player State Architecture

The player context coordinates playback-related state between the application's components.

```mermaid
flowchart TD
    A[User Interaction] --> B[Player Context]
    B --> C[Current Track]
    B --> D[Playback State]
    B --> E[Track Progress]
    B --> F[Song Collection]
    C --> G[Floating Player]
    D --> G
    E --> G
```

### Application Data Flow

```mermaid
flowchart TD
    A[Visitor] --> B[Homepage]
    B --> C[Music Archive]
    B --> D[Song Request]
    C --> E[Track Selection]
    E --> F[Player Context]
    F --> G[Floating Player]
    D --> H[Request API]
    H --> I[Database]
    J[Administrator] --> K[Admin Interface]
    K --> L[Management API]
    L --> I
```

## Project Structure

The following structure represents the main application areas.

```text
Lonley/
│
├── app/
│   ├── admin/
│   ├── api/
│   ├── songs/
│   ├── request/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
│
├── components/
│   ├── CustomCursor.js
│   ├── FloatingPlayer.js
│   ├── GooeyToasterClient.js
│   ├── ...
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
│       ├── HomePage.png
│       └── RequestPage.png
│
├── package.json
├── package-lock.json
└── README.md
```

The structure is representative and may change as the application evolves.

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- MongoDB connection, if database-dependent features are required

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/raihan-rifat07/Lonley.git
```

#### 2. Navigate to the project directory

```bash
cd Lonley
```

#### 3. Install dependencies

```bash
npm install
```

#### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB_NAME=lonely
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Configure any additional environment variables required by your application.

Do not commit real database credentials or private secrets.

#### 5. Start the development server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## Environment Configuration

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB_NAME` | MongoDB database name |
| `NEXT_PUBLIC_SITE_URL` | Public application URL |

Keep sensitive credentials on the server side. Only variables intentionally designed for public exposure should use the `NEXT_PUBLIC_` prefix.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm run start` | Start the production server |

## Application Modules

### Home

The main entry point of the application, introducing the visual identity and music experience.

### Music Archive

Provides access to the available music collection and search functionality.

### Player Context

Coordinates shared playback-related state across the application.

### Floating Player

Provides a persistent player interface for accessing playback controls.

### Song Requests

Provides a dedicated interface for submitting song requests.

### Administration

Provides a separate interface for supported administrative operations.

### API Layer

Handles server-side application operations and database communication.

## Data Management

LONELY supports local song data and MongoDB integration.

The local song data module provides the application's song information, while MongoDB supports persistent application data.

The availability of database-dependent features depends on the configured environment and database connection.

For development and deployment, ensure that the database connection is valid and that the application has the required permissions.

## Design Philosophy

The visual direction of LONELY is built around restraint, atmosphere, and interaction.

| Principle | Description |
|---|---|
| Minimalism | Keep the interface focused and uncluttered |
| Nostalgia | Create a visual language inspired by personal music collections |
| Motion | Use animation to provide meaningful interaction feedback |
| Consistency | Maintain a unified design language across pages |
| Responsiveness | Adapt the experience to different screen sizes |

The objective is to make the application feel closer to revisiting a personal collection of memories than navigating a conventional streaming dashboard.

## Responsive Experience

The application is designed to support different screen sizes.

Responsive considerations include:

- Flexible page layouts.
- Scalable interface elements.
- Mobile-friendly interaction patterns.
- Readable typography.
- Adaptable player components.

## Development Guidelines

When working on the project, consider the following:

- Keep reusable UI elements inside the components directory.
- Keep shared player state inside the player context.
- Keep server-side operations inside the appropriate API routes.
- Keep sensitive configuration in environment variables.
- Avoid unnecessary dependencies.
- Maintain consistency with the existing design language.
- Test important application flows after making changes.

## Development Checklist

Before submitting changes, verify:

- [ ] The development server starts successfully.
- [ ] The homepage renders correctly.
- [ ] The music archive loads.
- [ ] Search functionality works.
- [ ] Player interactions work correctly.
- [ ] Song thumbnails display correctly.
- [ ] Song requests are handled correctly.
- [ ] Database-dependent functionality works.
- [ ] Responsive layouts are usable.
- [ ] The production build completes successfully.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Deployment

LONELY can be deployed to hosting platforms that support Next.js applications.

### General Deployment Workflow

1. Push the latest project changes to GitHub.
2. Connect the repository to your hosting provider.
3. Configure all required production environment variables.
4. Install project dependencies.
5. Run the production build.
6. Deploy the application.
7. Verify application routes and database connectivity.

Make sure all required environment variables are configured in the hosting environment before deployment.

## Troubleshooting

| Problem | Suggested Check |
|---|---|
| Development server fails | Verify Node.js and dependency installation |
| MongoDB connection fails | Check the MongoDB connection string and network access |
| Songs do not appear | Inspect local song data and API responses |
| Thumbnails do not load | Verify image URLs and fallback handling |
| Production build fails | Review build logs and component boundaries |
| Environment variables are missing | Check `.env.local` and hosting configuration |
| UI animations fail | Check browser console and animation dependencies |

## Roadmap

The following improvements represent potential future development directions.

- [ ] Expand the music archive.
- [ ] Improve music discovery and filtering.
- [ ] Refine playback interactions.
- [ ] Enhance the mobile listening experience.
- [ ] Improve interface transitions.
- [ ] Continue refining administration tools.
- [ ] Improve application performance.
- [ ] Improve accessibility and usability.

## Contributing

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the application locally.
5. Submit a pull request with a clear description of your changes.

For bug reports, include reproduction steps, expected behavior, actual behavior, and screenshots where applicable.

## Security

- Never commit `.env.local`.
- Keep database credentials private.
- Use strong administrative credentials and secrets.
- Validate user-submitted information on the server.
- Protect administrative operations.
- Avoid exposing private information through public APIs.
- Review dependencies and update them when necessary.

## License

No license has currently been specified for this repository. All rights remain with their respective owners unless a license is added.

## Acknowledgements

Built with the open-source ecosystem around Next.js, React, MongoDB, and modern web technologies.

Thanks to the developers and maintainers of the libraries and tools that make this project possible.

---

<p align="center">
  <em>Some songs never really leave.</em>
</p>

<p align="center">
  <strong>LONELY</strong>
  <br />
  Songs for the quiet hours.
</p>

# FiveQA
<div align="center">

[![Version](https://img.shields.io/badge/version-2.0.0--a-red)](https://img.shields.io/badge/version-2.0.0-red) [![Stability](https://img.shields.io/badge/stability-Exceptions%20likely-yellowgreen)](https://img.shields.io/badge/stability-Exceptions%20likely-yellowgreen) [![Support Server](https://img.shields.io/badge/support-FiveQA%20Server-informational)](https://discord.gg/QdWDgf4vwA)
</div>

**FiveQA** is a comprehensive, unified emergency dispatch platform designed for reliability when it matters most. Inspired by [ProQA](https://prioritydispatch.net/proqa/) by [Priority Dispatch Corp](https://prioritydispatch.net), FiveQA combines Police, Fire, and Medical priority dispatch systems into a single platform built for modern dispatch centers.

## Features

- **Police Priority Dispatch (PPDS)** — Standardized call-taking protocols for consistent law enforcement responses.
- **Fire Priority Dispatch (FPDS)** — Comprehensive fire emergency protocols for accurate resource deployment.
- **Medical Priority Dispatch (MPDS)** — Medically approved protocols including pre-arrival instructions.
- **Community Location Presets** — Custom location configurations per community for quick address lookups.
- **Response Plan Templates** — Predefined, customizable response plans ensuring appropriate resource allocation.
- **Configurable Protocols** — Flexible question systems that adapt to local requirements while maintaining dispatch standards.

---

## Tech Stack

FiveQA is a [Tauri](https://tauri.app) desktop app — a Next.js/React frontend (statically exported) wrapped in a native Rust shell.

- **Frontend** — Next.js 16, React 19, Tailwind CSS 4, Radix UI primitives.
- **Desktop shell** — Tauri 2 (Rust), producing native Windows/macOS/Linux builds.
- **Database** — local SQLite via `tauri-plugin-sql`, with migrations in [src-tauri/migrations](src-tauri/migrations) applied automatically on startup ([src-tauri/src/db.rs](src-tauri/src/db.rs)).
- **Authentication** — Discord OAuth2 (implicit grant), handled by a loopback HTTP server embedded in the Rust backend ([src-tauri/src/discord_oauth.rs](src-tauri/src/discord_oauth.rs)) — no third-party auth provider.

## Running Locally

### Prerequisites

- [Bun](https://bun.sh), used as the package manager:

  ```bash
  curl -fsSL https://bun.sh/install | bash
  ```

- [Rust](https://www.rust-lang.org/tools/install) and the platform build tools Tauri needs (WebView2 on Windows, build-essential/webkit2gtk on Linux, Xcode command line tools on macOS). See the [Tauri prerequisites guide](https://v2.tauri.app/start/prerequisites/) for your OS.

### Install dependencies

```bash
bun install
```

### Set up Discord OAuth

Authentication uses Discord's OAuth2 implicit grant — no backend secret required. Create an application at the [Discord Developer Portal](https://discord.com/developers/applications), then under OAuth2 add the following redirect URI (it must match exactly, including the port — Discord doesn't allow arbitrary loopback ports):

```
http://127.0.0.1:53791/callback
```

Add the application's client ID to a `.env.local` file:

```env
NEXT_PUBLIC_DISCORD_CLIENT_ID=your_client_id
```

### Database

No setup needed — the app stores data in a local SQLite file in the OS app-data directory, and pending migrations run automatically on launch.

### Start the dev server

```bash
bun tauri dev
```

This builds the Rust shell and launches the app window, with the Next.js dev server running underneath for hot-reloading.

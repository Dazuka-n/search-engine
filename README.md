# Web App Guy (MVP)

A semantic & NLP-powered search engine for discovering web apps, tools, and tutorials—built with **React (JavaScript JSX)**, **Tailwind CSS v4**, **Express**, and **SQLite**.

## Features (MVP)
- **Web App Guy UI (`client/`)**:
  - Pure JavaScript (`.jsx` / `.js`) React 19 + Vite + Tailwind CSS v4 frontend
  - Animated floating SVG backdrop, glowing command-style search bar (`/` or `Ctrl/Cmd+K`), and staggered card animations
  - Light & Dark theme toggle, Grid/List view switch, and interactive tag pills
  - **Add / Suggest Web App** modal (supports direct database insertion and V2 review queue) and **Tool Details** modal
- **Semantic + NLP Search Service (`server/services/searchService.js`)**:
  - Natural-language stopword filtering, suffix stemming, and bigram matching
  - Multi-word phrase intent detection (e.g., *Audio Cleanup & Podcasting*, *Background Removal*, *Diagramming & Architecture*, *Learning & Roadmaps*)
  - BM25 length-normalized scoring with IDF weighting, concept cluster expansion, pricing/tutorial intent boosts, and `alternative to <tool>` ranking
  - Transparent **NLP Understood** strip in the UI showing detected task, keywords, and related concepts
- **Modular Backend & SQLite (`server/`)**:
  - Layered architecture (`config/`, `db/`, `services/`, `middleware/`, `routes/`) using Node's built-in `node:sqlite`
  - **MVP fields**: `name`, `description`, `url`, `tutorial_url`, `category`, `tags`, `pricing`, `rating`
  - **V2-ready schema**: `status`, `last_checked_at`, `alternatives`, `region_availability`, `upvotes`, `downvotes`, plus `tool_suggestions` table

## Quick Start

```powershell
# Install backend & frontend dependencies
npm install
npm --prefix client install

# (Optional) Reset and seed 28 dummy tools
npm run seed

# Build the React frontend and start the server
npm run build
npm start
```

Open **http://localhost:3000** in your browser.

### Development Mode
```powershell
npm run dev:server   # Express API on http://localhost:3000
npm run dev:client   # Vite dev server on http://localhost:5173 (proxies /api to :3000)
```

## V2 Roadmap (Schema-Ready)
- Automated URL health checker (`active` / `redirected` / `dead`) with alternative tool recommendations
- Region / country availability detection
- Community upvote / downvote rating algorithm
- Admin review workflow for `tool_suggestions`
- AI multi-tool assessment & comparison

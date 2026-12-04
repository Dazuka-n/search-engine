# Dazuka Search Engine (MVP)

A semantic & NLP-powered search engine for discovering websites, tools, and tutorials, backed by SQLite.

## Features (MVP)
- **SQLite Database (`data/tools.db`)** storing `name`, `description`, `url`, `tutorial_url`, `category`, `tags`, `pricing`, and `rating`, plus v2-ready columns (`status`, `last_checked_at`, `alternatives`, `region_availability`, `upvotes`, `downvotes`) and a `tool_suggestions` table.
- **Semantic + NLP Search Engine (`server/searchEngine.js`)**:
  - Natural language stopword filtering & suffix stemming
  - Concept & synonym expansion (e.g. *"remove background"* → `cutout`, `transparent`, `png`, `photo`)
  - Intent detection (`free` / `open source`, `tutorial` / `learn`, `alternative to <tool>`)
  - IDF-weighted field scoring + fuzzy typo matching
- **Modern UI (`public/`)**:
  - Instant search with NLP intent transparency strip
  - Category, pricing, and sort filters
  - Dark & Light theme toggle
  - **Add Tool** modal to insert new tools directly into SQLite

## Quick Start

```bash
npm install
npm run seed   # (optional) resets and seeds 28 dummy tools
npm start      # starts server at http://localhost:3000
```

## V2 Roadmap (Schema-Ready)
- Automated URL health checker (active / redirected / dead) with alternative tool recommendations
- Region / country availability detection
- Community upvote / downvote rating algorithm
- User tool suggestion & feedback queue
- AI multi-tool assessment & comparison

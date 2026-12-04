import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import { env } from '../config/env.js';

if (!fs.existsSync(env.dataDir)) {
  fs.mkdirSync(env.dataDir, { recursive: true });
}

const db = new DatabaseSync(env.dbPath);

// Configure SQLite for reliability and concurrent read performance
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  PRAGMA foreign_keys = ON;
`);

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS tools (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    url TEXT NOT NULL,
    tutorial_url TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'General',
    tags TEXT NOT NULL DEFAULT '[]',
    pricing TEXT NOT NULL DEFAULT 'Free',
    rating REAL NOT NULL DEFAULT 4.5,
    -- V2-ready fields
    status TEXT NOT NULL DEFAULT 'active',
    last_checked_at TEXT DEFAULT NULL,
    alternatives TEXT NOT NULL DEFAULT '[]',
    region_availability TEXT NOT NULL DEFAULT 'global',
    upvotes INTEGER NOT NULL DEFAULT 0,
    downvotes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_tools_category ON tools(category);
  CREATE INDEX IF NOT EXISTS idx_tools_pricing ON tools(pricing);
  CREATE INDEX IF NOT EXISTS idx_tools_rating ON tools(rating DESC);

  CREATE TABLE IF NOT EXISTS tool_suggestions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    tutorial_url TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'General',
    submitted_by TEXT NOT NULL DEFAULT 'anonymous',
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Lightweight additive migrations for existing databases
function ensureColumn(table, column, definition) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

ensureColumn('tools', 'updated_at', "TEXT NOT NULL DEFAULT ''");
ensureColumn('tool_suggestions', 'category', "TEXT NOT NULL DEFAULT 'General'");

export default db;

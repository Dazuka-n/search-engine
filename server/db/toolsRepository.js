import db from './connection.js';

function safeJsonParse(str, fallback = []) {
  try {
    const parsed = JSON.parse(str);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function mapToolRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    url: row.url,
    tutorial_url: row.tutorial_url || '',
    category: row.category,
    tags: safeJsonParse(row.tags, []),
    pricing: row.pricing,
    rating: Number(row.rating),
    status: row.status,
    last_checked_at: row.last_checked_at,
    alternatives: safeJsonParse(row.alternatives, []),
    region_availability: row.region_availability,
    upvotes: row.upvotes,
    downvotes: row.downvotes,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

const stmts = {
  getAll: db.prepare('SELECT * FROM tools ORDER BY rating DESC, id ASC'),
  getById: db.prepare('SELECT * FROM tools WHERE id = ?'),
  count: db.prepare('SELECT COUNT(*) as count FROM tools'),
  categories: db.prepare('SELECT category, COUNT(*) as count FROM tools GROUP BY category ORDER BY count DESC'),
  insert: db.prepare(`
    INSERT INTO tools (name, description, url, tutorial_url, category, tags, pricing, rating, alternatives, region_availability)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  deleteById: db.prepare('DELETE FROM tools WHERE id = ?'),
  insertSuggestion: db.prepare(`
    INSERT INTO tool_suggestions (name, url, description, tutorial_url, category, submitted_by)
    VALUES (?, ?, ?, ?, ?, ?)
  `),
  listSuggestions: db.prepare('SELECT * FROM tool_suggestions ORDER BY created_at DESC LIMIT 50')
};

export const toolsRepository = {
  findAll() {
    return stmts.getAll.all().map(mapToolRow);
  },

  findById(id) {
    return mapToolRow(stmts.getById.get(id));
  },

  count() {
    return stmts.count.get().count;
  },

  getCategoryStats() {
    return stmts.categories.all();
  },

  create({
    name,
    description,
    url,
    tutorial_url = '',
    category = 'General',
    tags = [],
    pricing = 'Free',
    rating = 4.5,
    alternatives = [],
    region_availability = 'global'
  }) {
    const result = stmts.insert.run(
      name.trim(),
      description.trim(),
      url.trim(),
      tutorial_url.trim(),
      category.trim(),
      JSON.stringify(tags),
      pricing.trim(),
      Number(rating),
      JSON.stringify(alternatives),
      region_availability
    );
    return this.findById(result.lastInsertRowid);
  },

  delete(id) {
    return stmts.deleteById.run(id).changes > 0;
  },

  clearAll() {
    db.exec("DELETE FROM tools; DELETE FROM sqlite_sequence WHERE name='tools';");
  },

  createSuggestion({ name, url, description = '', tutorial_url = '', category = 'General', submitted_by = 'anonymous' }) {
    const result = stmts.insertSuggestion.run(
      name.trim(),
      url.trim(),
      description.trim(),
      tutorial_url.trim(),
      category.trim(),
      submitted_by.trim()
    );
    return {
      id: result.lastInsertRowid,
      name: name.trim(),
      url: url.trim(),
      description: description.trim(),
      tutorial_url: tutorial_url.trim(),
      category: category.trim(),
      status: 'pending'
    };
  },

  listSuggestions() {
    return stmts.listSuggestions.all();
  }
};

class LeadModel {
  constructor(db) {
    this.db = db;
  }

  create({ name, phone, message, source = 'landing' }) {
    const stmt = this.db.prepare(`
      INSERT INTO leads (name, phone, message, source)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(name, phone, message || '', source);
    return this.findById(result.lastInsertRowid);
  }

  findById(id) {
    return this.db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  }

  findAll({ status, limit = 100, offset = 0 } = {}) {
    if (status) {
      return this.db.prepare(`
        SELECT * FROM leads WHERE status = ?
        ORDER BY created_at DESC LIMIT ? OFFSET ?
      `).all(status, limit, offset);
    }
    return this.db.prepare(`
      SELECT * FROM leads
      ORDER BY created_at DESC LIMIT ? OFFSET ?
    `).all(limit, offset);
  }

  count() {
    return this.db.prepare('SELECT COUNT(*) as count FROM leads').get();
  }

  countByStatus() {
    return this.db.prepare(`
      SELECT status, COUNT(*) as count
      FROM leads GROUP BY status
    `).all();
  }
}

module.exports = LeadModel;
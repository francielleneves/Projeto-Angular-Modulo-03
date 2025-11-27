const db = require('../db');

module.exports = {

  findByEmail(email) {
    return db.prepare(`
      SELECT * FROM users WHERE email = ?
    `).get(email);
  },

  findById(id) {
    return db.prepare(`
      SELECT id, username, email, role, createdAt
      FROM users
      WHERE id = ?
    `).get(id);
  },

  create(user) {
    const stmt = db.prepare(`
      INSERT INTO users (id, username, email, password, role, createdAt)
      VALUES (?, ?, ?, ?, ?, datetime('now'))
    `);

    stmt.run(
      user.id,
      user.username,
      user.email,
      user.password,
      user.role
    );

    return this.findById(user.id);
  }
};

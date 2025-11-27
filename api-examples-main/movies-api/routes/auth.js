// auth.js (ou similar)
const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('./db'); // sua conexão better-sqlite3
const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT id, username, email, password, role FROM users WHERE email = ?').get(email);
  if (!user) return res.status(401).json({ message: 'Usuário não encontrado' });

  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Senha incorreta' });

  const token = 'TOKEN_' + user.id; // troque por JWT se quiser
  return res.json({
    token,
    user: {
      id: user.id,
      name: user.username,
      email: user.email,
      role: user.role
    }
  });
});

module.exports = router;

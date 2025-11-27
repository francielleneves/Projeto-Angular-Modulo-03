const bcrypt = require('bcryptjs');
const db = require('./db');  // Usa o arquivo db.js da pasta raiz movies-api
const crypto = require('crypto');

async function createAdmin() {
  const id = crypto.randomUUID();
  const username = "Admin";
  const email = "admin@admin.com";
  const plainPass = "admin1234";

  const hash = await bcrypt.hash(plainPass, 10);

  db.prepare(`
    INSERT INTO users (id, username, email, password, role, createdAt)
    VALUES (?, ?, ?, ?, 'admin', datetime('now'))
  `).run(id, username, email, hash);

  console.log("==============================================");
  console.log(" ADMIN CRIADO COM SUCESSO! ");
  console.log(" Email:", email);
  console.log(" Senha:", plainPass);
  console.log(" Role: admin");
  console.log("==============================================");
}

createAdmin();

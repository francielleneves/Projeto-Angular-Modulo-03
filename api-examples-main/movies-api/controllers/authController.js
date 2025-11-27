const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const userModel = require('../models/userModel');

const SECRET = "MEGA_CHAVE_SUPER_SECRETA"; // Pode trocar

module.exports = {

  async login(req, res) {
    const { email, password } = req.body;

    const user = userModel.findByEmail(email);
    if (!user) {
      return res.status(400).json({ message: "Usuário não encontrado" });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(400).json({ message: "Senha incorreta" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login realizado com sucesso!",
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        username: user.username
      }
    });
  },


  async register(req, res) {
    const { username, email, password, role } = req.body;

    const exists = userModel.findByEmail(email);
    if (exists) {
      return res.status(400).json({ message: "Email já está em uso" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = {
      id: crypto.randomUUID(),
      username,
      email,
      password: hash,
      role: role || "user"
    };

    const created = userModel.create(user);
    res.json(created);
  }
};

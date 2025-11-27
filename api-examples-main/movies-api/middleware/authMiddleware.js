const jwt = require('jsonwebtoken');
const SECRET = "MEGA_CHAVE_SUPER_SECRETA";

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: "Token não informado" });

  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Token inválido" });
  }
};

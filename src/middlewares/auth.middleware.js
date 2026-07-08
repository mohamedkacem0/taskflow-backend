const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // token recieve in the header: Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'No se proporcionó token' });
  }

  const token = authHeader.split(' ')[1]; // token extraccion

  if (!token) {
    return res.status(401).json({ error: 'Token mal formado' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // token made by server verification 
    req.user = decoded; // save user data as new property to the request. 
    next(); // continue to controller
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
};

module.exports = authMiddleware;
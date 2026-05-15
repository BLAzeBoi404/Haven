const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'aura_secret_key');
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      res.status(401).json({ message: 'Не авторизован, токен недействителен' });
    }
  }
  if (!token) res.status(401).json({ message: 'Нет токена авторизации' });
};

const provider = (req, res, next) => {
  if (req.user && req.user.role === 'PROVIDER') {
    next();
  } else {
    res.status(403).json({ message: 'Доступ запрещен. Требуется статус Исполнителя' });
  }
};

module.exports = { protect, provider };
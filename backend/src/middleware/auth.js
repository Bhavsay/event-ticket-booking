const jwt = require('jsonwebtoken');
const AppError = require('../errors');

exports.authenticate = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  try {
    if (scheme !== 'Bearer') throw new Error('Missing token');
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError(401, 'Authentication required');
  }
  next();
};

exports.requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') throw new AppError(403, 'Admin access required');
  next();
};
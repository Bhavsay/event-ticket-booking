const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../errors');

// strings only, which also blocks query-operator injection
const isText = (value) => typeof value === 'string' && value.trim() !== '';

const session = (user) => ({
  token: jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { id: user.id, name: user.name, email: user.email, role: user.role },
});

exports.register = async ({ name, email, password }) => {
  if (![name, email, password].every(isText) || password.length < 8) {
    throw new AppError(400, 'Name, email and a password of 8+ characters are required');
  }
  const passwordHash = await bcrypt.hash(password, 10);
  return session(await User.create({ name, email, passwordHash }));
};

exports.login = async ({ email, password }) => {
  if (![email, password].every(isText)) {
    throw new AppError(400, 'Email and password are required');
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new AppError(401, 'Invalid email or password');
  }
  return session(user);
};
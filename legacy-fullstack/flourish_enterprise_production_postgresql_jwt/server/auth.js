
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

function signUser(user) {
  return jwt.sign({
    email: user.email,
    role: user.role,
    emp: user.emp || '',
    client: user.client || '',
    name: user.name || ''
  }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return res.status(401).json({ ok: false, error: 'Token required' });
  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ ok: false, error: 'Invalid token' });
  }
}

function checkPassword(input, stored) {
  if (!stored) return false;
  if (stored.startsWith('$2a$') || stored.startsWith('$2b$')) return bcrypt.compareSync(input, stored);
  return input === stored;
}

function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

module.exports = { signUser, authRequired, checkPassword, hashPassword };

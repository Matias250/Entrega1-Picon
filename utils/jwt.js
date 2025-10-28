const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'secretkey';

function generateToken(user) {
const payload = { id: user._id, email: user.email, role: user.role };
return jwt.sign(payload, secret, { expiresIn: '1h' });
}

module.exports = { generateToken };

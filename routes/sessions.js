const express = require('express');
const router = express.Router();
const passport = require('../config/passport');
const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const { jwtAuth, roleAuthorization } = require('../middlewares/auth'); // 👈 importamos los middlewares

router.post('/register', async (req, res) => {
  // ...código del registro...
});

router.post('/login', (req, res, next) => {
  // ...código del login...
});

router.get('/current', passport.authenticate('current', { session: false }), (req, res) => {
res.json({ user: req.user });
});

router.get('/perfil', jwtAuth, (req, res) => {
res.json({ user: req.user });
});

router.get('/admin', jwtAuth, roleAuthorization('admin'), (req, res) => {
res.json({ message: 'Bienvenido, admin!' });
});

module.exports = router;

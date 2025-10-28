const passport = require('passport');

function jwtAuth(req, res, next) {
return passport.authenticate('current', { session: false }, (err, user, info) => {
    if (err) return res.status(500).json({ error: 'Error de autenticación' });
    if (!user) return res.status(401).json({ error: 'Token inválido o inexistente' });
    req.user = user; // guardamos el usuario decodificado del token
    next();
})(req, res, next);
}

function roleAuthorization(roles = []) {

if (typeof roles === 'string') roles = [roles];
return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Usuario no autenticado' });
    if (!roles.includes(req.user.role))
    return res.status(403).json({ error: 'Acceso no autorizado' });
    next();
};
}

module.exports = { jwtAuth, roleAuthorization };

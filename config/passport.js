const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const User = require('../models/User');

passport.use('login', new LocalStrategy(
{ usernameField: 'email' },
async (email, password, done) => {
    try {
    const user = await User.findOne({ email });
    if (!user) return done(null, false, { message: 'Usuario no encontrado' });
    if (!user.isValidPassword(password))
        return done(null, false, { message: 'Contraseña incorrecta' });
    return done(null, user);
    } catch (err) {
    return done(err);
    }
}
));

passport.use('current', new JwtStrategy(
{
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET
},
async (payload, done) => {
    try {
    const user = await User.findById(payload.id).select('-password');
    if (!user) return done(null, false);
    return done(null, user);
    } catch (err) {
    return done(err, false);
    }
}
));

module.exports = passport;

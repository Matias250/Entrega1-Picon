const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
first_name: String,
last_name: String,
email: { type: String, unique: true },
age: Number,
password: String,
cart: { type: mongoose.Schema.Types.ObjectId, ref: 'Cart' },
role: { type: String, default: 'user' }
});

UserSchema.pre('save', function (next) {
if (!this.isModified('password')) return next();
this.password = bcrypt.hashSync(this.password, 10);
next();
});

UserSchema.methods.isValidPassword = function (plainPass) {
return bcrypt.compareSync(plainPass, this.password);
};

module.exports = mongoose.model('User', UserSchema);

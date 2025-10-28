require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const passport = require('./config/passport');
const cookieParser = require('cookie-parser');
const sessionRoutes = require('./routes/sessions');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ Mongo conectado'))
.catch(err => console.error('❌ Error Mongo', err));

app.use('/api/sessions', sessionRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server escuchando en puerto ${PORT}`));

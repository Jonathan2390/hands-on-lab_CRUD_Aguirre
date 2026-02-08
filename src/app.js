import express from 'express';
import mongoose from 'mongoose';
import passport from 'passport';

import userRouter from './routes/userRouter.js';
import sessionsRouter from './routes/sessions.router.js';
import initializePassport from './config/passport.config.js';


const app = express();

/* MOngo atlas */
const uri = 'mongodb+srv://pruebas:Mongo1234@cluster0.riezq1x.mongodb.net/ecommerce?retryWrites=true&w=majority';

mongoose.connect(uri)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB error:', err));

/* middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* passport */
initializePassport();
app.use(passport.initialize());

/* ROutes */
app.use('/api/users', userRouter);
app.use('/api/sessions', sessionsRouter);

/* server */
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Start Server in Port ${PORT}`);
});


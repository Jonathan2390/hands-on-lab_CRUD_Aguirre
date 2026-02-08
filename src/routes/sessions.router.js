import { Router } from 'express';
import jwt from 'jsonwebtoken';
import passport from 'passport';

import userModel from '../models/userModel.js';
import { isValidPassword } from '../utils/bcrypt.js';

const router = Router();

/* TEST (clave para debug) */
router.get('/test', (req, res) => {
    res.send({ status: 'sessions router OK' });
});

/* LOGIN */
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(401).send({ error: 'Invalid credentials' });
    }

    if (!isValidPassword(user, password)) {
        return res.status(401).send({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
        { user: { id: user._id, role: user.role } },
        'jwtSecretKey',
        { expiresIn: '1h' }
    );

    res.send({ token });
});

/* CURRENT */
router.get(
    '/current',
    passport.authenticate('jwt', { session: false }),
    (req, res) => {
        const { password, ...userWithoutPassword } = req.user.toObject();
        res.send(userWithoutPassword);
    }
);

export default router;

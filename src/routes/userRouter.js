import { Router } from 'express';
import userModel from '../models/userModel.js';
import { createHash } from '../utils/bcrypt.js';
import cartModel from '../models/cartModel.js';


const router = Router();

/* 
Crear usuario
 */
router.post('/', async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;

        if (!first_name || !last_name || !email || !password) {
            return res.status(400).send({ error: 'Missing required fields' });
        }

        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.status(400).send({ error: 'User already exists' });
        }

        //   crear carrito vacío
        const cart = await cartModel.create({});

        //   crear usuario con referencia al carrito
        const user = await userModel.create({
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
            cart: cart._id
        });

        res.status(201).send(user);

    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Internal server error' });
    }
});


/* obtener todos los usuarios */
router.get('/', async (req, res) => {
    try {
        const users = await userModel.find();
        res.send(users);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Internal server error' });
    }
});

/* obtener por ID */
router.get('/:uid', async (req, res) => {
    try {
        const user = await userModel.findById(req.params.uid);
        if (!user) {
            return res.status(404).send({ error: 'User not found' });
        }
        res.send(user);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Internal server error' });
    }
});

/* Actualizar*/
router.put('/:uid', async (req, res) => {
    try {
        const user = await userModel.findByIdAndUpdate(
            req.params.uid,
            req.body,
            { new: true }
        );

        if (!user) {
            return res.status(404).send({ error: 'User not found' });
        }

        res.send(user);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Internal server error' });
    }
});

/* eliminar */
router.delete('/:uid', async (req, res) => {
    try {
        const user = await userModel.findByIdAndDelete(req.params.uid);

        if (!user) {
            return res.status(404).send({ error: 'User not found' });
        }

        res.send({ status: 'User deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Internal server error' });
    }
});

export default router;

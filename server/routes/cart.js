import express from 'express';
import {auth} from '../middleware/auth.js';
import { addToCart, getCart, removeFromCart, clearCart } from '../controllers/cartController.js';

const router = express.Router();

router.post('/add', auth, addToCart);
router.get('/', auth, getCart);
router.delete('/remove/:skillId', auth, removeFromCart);
router.delete('/clear', auth, clearCart);

export default router;
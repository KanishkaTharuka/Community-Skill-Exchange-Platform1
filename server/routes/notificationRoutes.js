import express from 'express';
import { getNotifications, markNotificationAsRead } from '../controllers/notificationController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, getNotifications);
router.put('/mark-read/:id', auth, markNotificationAsRead);

export default router;
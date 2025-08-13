import express from 'express';
import { sendMessage, getReceivedMessages, getConversation } from '../controllers/messageController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/send', auth, sendMessage);
router.get('/received', auth, getReceivedMessages);
router.get('/conversation/:senderId/:receiverId', auth, getConversation);

export default router;
import express from 'express';
import { createContact, getContacts, deleteContact, replyToContact, getUserContacts } from '../controllers/contactController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/contact', createContact);

// User routes (protected)
router.get('/user/contacts', auth, getContacts);

// Admin routes (protected)
router.get('/admin/contacts', auth, getContacts);
router.delete('/admin/contact/:id', auth, deleteContact);
router.post('/admin/contact/:id/reply', auth, replyToContact);
export default router;
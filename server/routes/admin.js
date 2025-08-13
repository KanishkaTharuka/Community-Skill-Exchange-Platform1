import express from 'express';
import { adminAuth } from '../middleware/auth.js';
import { getAllUsers, deleteUser, getSkills, putApproveSkill, putRejectSkill, deleteSkills } from '../controllers/adminController.js';

const router = express.Router();

router.get('/dashboard', adminAuth, (req, res) => {
    res.json({ msg: 'Welcome to Admin Dashboard' });
});

router.get('/users', adminAuth, getAllUsers);
router.delete('/user/:id', adminAuth, deleteUser);
router.get('/skills', adminAuth, getSkills);
router.put('/skills/:id/approve', adminAuth, putApproveSkill);
router.put('/skills/:id/reject', adminAuth, putRejectSkill);
router.delete('/skills/:id', adminAuth, deleteSkills);


export default router;
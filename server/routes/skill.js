import express from 'express';
import { auth }from '../middleware/auth.js';
import {
    postTeachSkill,
    postLearnSkill,
    getApprovedSkills,
    getUserSkills,
    updateTeachSkill,
    updateLearnSkill,
    likePost,
    commentPost,
    getSkillById,
    acceptSkill,
    getLearnSkillById,
    getTeachSkillById,
    getFeaturedSkills,

} from '../controllers/skillController.js';

const router = express.Router();

router.post('/teach', auth, postTeachSkill);
router.post('/learn', auth, postLearnSkill);
router.get('/approved', getApprovedSkills);
router.get('/user', auth, getUserSkills);
router.put('/teach/:id', auth, updateTeachSkill);
router.put('/learn/:id', auth, updateLearnSkill);
router.post('/:id/like', auth, likePost);
router.post('/:id/comment', auth, commentPost);
router.get('/teachSkills/:id', auth, getSkillById); 
router.get('/learnSkills/:id', auth, getSkillById);
router.post('/accept', auth, acceptSkill);
router.get('/teachSkills/:id', auth, getTeachSkillById);
router.get('/learnSkills/:id', auth, getLearnSkillById);
router.get('/featured', auth, getFeaturedSkills);

export default router;
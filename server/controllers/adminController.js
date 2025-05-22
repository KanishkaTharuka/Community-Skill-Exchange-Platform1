import User from '../models/User.js';
import TeachSkill from '../models/TeachSkill.js';
import LearnSkill from '../models/LearnSkill.js';


export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        console.error('Error in getAllUsers:', error.stack);
        res.status(500).json({ msg: 'Server error: Failed to fetch users' });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        await user.deleteOne();
        res.json({ msg: 'User deleted successfully' });
    } catch (error) {
        console.error('Error in deleteUser:', error.stack);
        res.status(500).json({ msg: 'Server error: Failed to delete user' });
    }
};

export const getSkills = async (req, res) => {
    try {
        const { type, status } = req.query;
        let teachSkills = [];
        let learnSkills = [];

        if (!type || type === 'teach') {
            teachSkills = await TeachSkill.find(status ? { status } : {})
                .populate('user', 'username')
                .lean();
        }
        if (!type || type === 'learn') {
            learnSkills = await LearnSkill.find(status ? { status } : {})
                .populate('user', 'username')
                .lean();
        }

        res.json({ teachSkills, learnSkills });
    } catch (error) {
        console.error('Error in getSkills:', error.stack);
        res.status(500).json({ msg: `Server error: Failed to fetch skills - ${error.message}` });
    }
};

export const putApproveSkill = async (req, res) => {
    try {
        let skill = await TeachSkill.findById(req.params.id);
        if (skill) {
            skill.status = 'approved';
            await skill.save();
            return res.json({ msg: 'Teach Skill approved' });
        }

        skill = await LearnSkill.findById(req.params.id);
        if (skill) {
            skill.status = 'approved';
            await skill.save();
            return res.json({ msg: 'Learn Skill approved' });
        }

        res.status(404).json({ msg: 'Skill not found' });
    } catch (error) {
        console.error('Error in putApproveSkill:', error.stack);
        res.status(500).json({ msg: 'Server error: Failed to approve skill' });
    }
};

export const putRejectSkill = async (req, res) => {
    try {
        let skill = await TeachSkill.findById(req.params.id);
        if (skill) {
            skill.status = 'rejected';
            await skill.save();
            return res.json({ msg: 'Teach Skill rejected' });
        }

        skill = await LearnSkill.findById(req.params.id);
        if (skill) {
            skill.status = 'rejected';
            await skill.save();
            return res.json({ msg: 'Learn Skill rejected' });
        }

        res.status(404).json({ msg: 'Skill not found' });
    } catch (error) {
        console.error('Error in putRejectSkill:', error.stack);
        res.status(500).json({ msg: 'Server error: Failed to reject skill' });
    }
};

export const deleteSkills = async (req, res) => {
    try {
        let skill = await TeachSkill.findById(req.params.id);
        if (skill) {
            await skill.deleteOne();
            return res.json({ msg: 'Teach Skill deleted' });
        }

        skill = await LearnSkill.findById(req.params.id);
        if (skill) {
            await skill.deleteOne();
            return res.json({ msg: 'Learn Skill deleted' });
        }

        res.status(404).json({ msg: 'Skill not found' });
    } catch (error) {
        console.error('Error in deleteSkills:', error.stack);
        res.status(500).json({ msg: 'Server error: Failed to delete skill' });
    }
};


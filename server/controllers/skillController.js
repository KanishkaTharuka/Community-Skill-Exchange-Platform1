import TeachSkill from '../models/TeachSkill.js';
import LearnSkill from '../models/LearnSkill.js';
import Notification from '../models/Notification.js';

export const postTeachSkill = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ msg: 'Request body is missing' });
        }

        const { skillName, category, description, availableTimes, method, dOfTeaching, sessionDuration, isFree, cost } = req.body;

        if (!skillName || !category || !description || !availableTimes || !method || !dOfTeaching || !sessionDuration || !isFree) {
            return res.status(400).json({ msg: 'All required fields must be provided' });
        }

        console.log('Request Body:', req.body); // Debugging log

        const availableTimesArray = availableTimes.split(',').map(time => time.trim());
        const teachSkill = new TeachSkill({
            user: req.user.id,
            skillName,
            category,
            description,
            availableTimes: availableTimesArray,
            method,
            dOfTeaching,
            sessionDuration,
            isFree,
            cost: isFree === 'Free' ? null : cost,
            photo: req.file ? `/uploads/${req.file.filename}` : null,
        });
        await teachSkill.save();
        res.json({ msg: 'Teach skill added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: err.message || 'Server error' });
    }
};

export const postLearnSkill = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ msg: 'Request body is missing' });
        }

        const { skillName, category, learningGoal, preferredTimes, method, startDate } = req.body;

        if (!skillName || !category || !learningGoal || !preferredTimes || !method || !startDate) {
            return res.status(400).json({ msg: 'All required fields must be provided' });
        }

        console.log('Request Body:', req.body); // Debugging log

        const preferredTimesArray = preferredTimes.split(',').map(time => time.trim());
        const learnSkill = new LearnSkill({
            user: req.user.id,
            skillName,
            category,
            learningGoal,
            preferredTimes: preferredTimesArray,
            method,
            startDate,
            photo: req.file ? `/uploads/${req.file.filename}` : null,
        });
        await learnSkill.save();
        res.json({ msg: 'Learn Skill submitted for approval' });
    } catch (error) {
        console.error('Error in postLearnSkill:', error);
        res.status(500).json({ msg: 'Server error' });
    }
};

export const getApprovedSkills = async (req, res) => {
    try {
        const teachSkills = await TeachSkill.find({ status: 'approved' })
            .populate('user', 'username photo');
        const learnSkills = await LearnSkill.find({ status: 'approved' })
            .populate('user', 'username photo');
        res.json({ teachSkills, learnSkills });
    } catch (error) {
        res.status(500).json({ msg: 'Server error' });
    }
};

export const getUserSkills = async (req, res) => {
    try {
        const teachSkills = await TeachSkill.find({ user: req.user.id })
            .populate('user', 'username photo');
        const learnSkills = await LearnSkill.find({ user: req.user.id })
            .populate('user', 'username photo');
        res.json({ teachSkills, learnSkills });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
};

export const updateTeachSkill = async (req, res) => {
    try {
        const updates = {
            skillName: req.body.skillName,
            category: req.body.category,
            description: req.body.description,
            availableTimes: req.body.availableTimes ? req.body.availableTimes.split(',').map(time => time.trim()) : [],
            method: req.body.method,
            dOfTeaching: req.body.dOfTeaching,
            sessionDuration: req.body.sessionDuration,
            isFree: req.body.isFree,
            cost: req.body.isFree === 'Free' ? null : req.body.cost,
        };
        if (req.file) {
            updates.photo = `/uploads/${req.file.filename}`;
        }
        const skill = await TeachSkill.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!skill) {
            return res.status(404).json({ msg: 'Teach skill not found' });
        }
        res.json({ skill });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: err.message || 'Server error' });
    }
};

export const updateLearnSkill = async (req, res) => {
    try {
        const updates = {
            skillName: req.body.skillName,
            category: req.body.category,
            learningGoal: req.body.learningGoal,
            preferredTimes: req.body.preferredTimes ? req.body.preferredTimes.split(',').map(time => time.trim()) : [],
            method: req.body.method,
            startDate: req.body.startDate,
        };
        if (req.file) {
            updates.photo = `/uploads/${req.file.filename}`;
        }
        const skill = await LearnSkill.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!skill) {
            return res.status(404).json({ msg: 'Learn skill not found' });
        }
        res.json({ skill });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: err.message || 'Server error' });
    }
};

export const likePost = async (req, res) => {
    try {
        const { skillType } = req.body;
        console.log(`Attempting to like skill with ID: ${req.params.id}, Type: ${skillType}`);

        // Validate skillType
        if (!skillType || !['teach', 'learn'].includes(skillType)) {
            return res.status(400).json({ msg: 'Skill type is required and must be "teach" or "learn"' });
        }

        // Check if req.user exists
        if (!req.user) {
            console.log('req.user is undefined');
            return res.status(401).json({ msg: 'User authentication failed: req.user is undefined' });
        }

        // Debug req.user structure
        console.log('req.user:', req.user);

        // Assuming req.user structure might be { user: { id: userId } }
        const userId = req.user.id || (req.user.user && req.user.user.id);
        if (!userId) {
            console.log('userId could not be extracted from req.user');
            return res.status(401).json({ msg: 'User authentication failed: userId not found' });
        }

        const skill = await (skillType === 'teach' ? TeachSkill : LearnSkill).findById(req.params.id);

        if (!skill) {
            console.log(`Skill with ID ${req.params.id} not found in ${skillType}Skills`);
            return res.status(404).json({ msg: 'Skill not found' });
        }

        // Ensure skill.likes is an array
        skill.likes = Array.isArray(skill.likes) ? skill.likes : [];
        console.log('skill.likes:', skill.likes);

        // Check if user has already liked
        if (skill.likes.includes(userId)) {
            return res.status(400).json({ msg: 'You have already liked this skill' });
        }

        skill.likes.push(userId);
        await skill.save();

        console.log(`Skill ${req.params.id} liked successfully, total likes: ${skill.likes.length}`);
        res.json({ msg: 'Liked', likes: skill.likes.length });
    } catch (err) {
        console.error(`Error liking skill ${req.params.id}:`, err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const commentPost = async (req, res) => {
    try {
        const { comment, skillType } = req.body;
        if (!comment) return res.status(400).json({ msg: 'Comment is required' });
        if (!skillType || !['teach', 'learn'].includes(skillType)) {
            return res.status(400).json({ msg: 'Skill type is required and must be "teach" or "learn"' });
        }

        if (!req.user) {
            console.log('req.user is undefined');
            return res.status(401).json({ msg: 'User authentication failed: req.user is undefined' });
        }

        const userId = req.user.id || (req.user.user && req.user.user.id);
        if (!userId) {
            console.log('userId could not be extracted from req.user');
            return res.status(401).json({ msg: 'User authentication failed: userId not found' });
        }

        const skill = await (skillType === 'teach' ? TeachSkill : LearnSkill).findById(req.params.id);

        if (!skill) return res.status(404).json({ msg: 'Skill not found' });

        skill.comments = Array.isArray(skill.comments) ? skill.comments : [];
        skill.comments.push(comment);
        await skill.save();

        res.json({ msg: 'Comment added', comment });
    } catch (err) {
        console.error(`Error commenting on skill ${req.params.id}:`, err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const getSkillById = async (req, res) => {
    try {
        const { id } = req.params;
        const skillType = req.query.type;

        if (!skillType || !['teach', 'learn'].includes(skillType)) {
            return res.status(400).json({ msg: 'Skill type is required and must be "teach" or "learn"' });
        }

        const SkillModel = skillType === 'teach' ? TeachSkill : LearnSkill;
        const skill = await SkillModel.findById(id).populate('user', 'username photo');

        if (!skill) {
            return res.status(404).json({ msg: 'Skill not found' });
        }

        res.json(skill);
    } catch (err) {
        console.error(`Error fetching skill ${req.params.id}:`, err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};


export const getTeachSkillById = async (req, res) => {
    try {
        const skill = await TeachSkill.findById(req.params.id).populate('user', 'username photo');
        if (!skill) {
            return res.status(404).json({ msg: 'Teach skill not found' });
        }
        res.json(skill);
    } catch (err) {
        console.error('Error fetching teach skill:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const getLearnSkillById = async (req, res) => {
    try {
        const skill = await LearnSkill.findById(req.params.id).populate('user', 'username photo');
        if (!skill) {
            return res.status(404).json({ msg: 'Learn skill not found' });
        }
        res.json(skill);
    } catch (err) {
        console.error('Error fetching learn skill:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const acceptSkill = async (req, res) => {
    try {
        const { skillId, skillType } = req.body;
        const userId = req.user.id;

        let skill;
        if (skillType === 'teach') {
            skill = await TeachSkill.findById(skillId);
        } else if (skillType === 'learn') {
            skill = await LearnSkill.findById(skillId);
        } else {
            return res.status(400).json({ msg: 'Invalid skill type' });
        }

        if (!skill) {
            return res.status(404).json({ msg: 'Skill not found' });
        }

        // Increment accepted count
        skill.acceptedCount = (skill.acceptedCount || 0) + 1;
        await skill.save();

        // Create a notification for the skill owner
        const notification = new Notification({
            user: skill.user, // Skill owner
            sender: userId, // User who accepted
            skillId,
            skillType,
            message: `Your ${skillType} skill "${skill.skillName}" has been accepted by another user!`,
        });
        await notification.save();

        res.json({ msg: 'Skill accepted successfully' });
    } catch (err) {
        console.error('Error accepting skill:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

// Get featured skills with pagination
export const getFeaturedSkills = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 6;
        const skip = (page - 1) * limit;

        // Fetch both teach and learn skills, sort by likes
        const [teachSkills, learnSkills] = await Promise.all([
            TeachSkill.find({ status: 'approved' })
                .populate('user', 'username avatar')
                .sort({ likes: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit),
            LearnSkill.find({ status: 'approved' })
                .populate('user', 'username avatar')
                .sort({ likes: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
        ]);

        // Combine and sort both types of skills
        const combinedSkills = [...teachSkills, ...learnSkills]
            .sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0));

        // Take only the required number of skills
        const skills = combinedSkills.slice(0, limit);

        // Get total count for pagination
        const [teachTotal, learnTotal] = await Promise.all([
            TeachSkill.countDocuments({ status: 'approved' }),
            LearnSkill.countDocuments({ status: 'approved' })
        ]);

        const total = teachTotal + learnTotal;

        res.json({
            skills,
            hasMore: total > skip + skills.length,
            total
        });
    } catch (err) {
        console.error('Error in getFeaturedSkills:', err);
        res.status(500).json({ msg: 'Server error while fetching featured skills' });
    }
};
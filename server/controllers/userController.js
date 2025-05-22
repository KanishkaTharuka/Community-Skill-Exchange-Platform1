import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ msg: 'Server error' });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const updates = {
            username: req.body.username,
            email: req.body.email,
            bio: req.body.bio || '',
            location: req.body.location || '',
            phone: req.body.phone || '',
        };
        if (req.file) {
            updates.photo = `/uploads/${req.file.filename}`;
        }
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json({ user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: err.message || 'Server error' });
    }
};
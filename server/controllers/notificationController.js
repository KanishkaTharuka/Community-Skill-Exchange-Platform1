import Notification from '../models/Notification.js';

export const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user.id })
            .populate('sender', 'username')
            .sort({ createdAt: -1 });
        res.json(notifications);
    } catch (err) {
        console.error('Error fetching notifications:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const markNotificationAsRead = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id);
        if (!notification) {
            return res.status(404).json({ msg: 'Notification not found' });
        }
        if (notification.user.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Unauthorized' });
        }
        notification.read = true;
        await notification.save();
        res.json({ msg: 'Notification marked as read' });
    } catch (err) {
        console.error('Error marking notification as read:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};
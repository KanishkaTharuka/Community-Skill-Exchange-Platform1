import Message from '../models/Message.js';

export const sendMessage = async (req, res) => {
    try {
        const { receiverId, message } = req.body;

        if (!receiverId || !message) {
            return res.status(400).json({ msg: 'Receiver ID and message are required' });
        }

        const newMessage = new Message({
            sender: req.user.id,
            receiver: receiverId,
            message,
        });

        await newMessage.save();
        res.json({ msg: 'Message sent successfully' });
    } catch (err) {
        console.error('Error sending message:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const getReceivedMessages = async (req, res) => {
    try {
        const messages = await Message.find({
            $or: [
                { receiver: req.user.id },
                { sender: req.user.id },
            ],
        })
            .populate('sender', 'username photo')
            .populate('receiver', 'username')
            .sort({ timestamp: -1 });
        res.json(messages);
    } catch (err) {
        console.error('Error fetching messages:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const getConversation = async (req, res) => {
    try {
        const { senderId, receiverId } = req.params;
        const messages = await Message.find({
            $or: [
                { sender: senderId, receiver: receiverId },
                { sender: receiverId, receiver: senderId },
            ],
        })
            .populate('sender', 'username photo')
            .sort({ timestamp: -1 });

        res.json(messages);
    } catch (err) {
        console.error('Error fetching conversation:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};
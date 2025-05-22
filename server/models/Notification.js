import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Receiver of the notification
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Sender (who accepted)
    skillId: { type: mongoose.Schema.Types.ObjectId, required: true },
    skillType: { type: String, required: true, enum: ['teach', 'learn'] },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
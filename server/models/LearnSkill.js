import mongoose from 'mongoose';

const learnSkillSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    skillName: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ['Music', 'Design', 'Programming', 'Cooking', 'Other'],
        required: true,
    },
    learningGoal: {
        type: String,
        required: true,
    },
    preferredTimes: {
        type: [String],
        enum: ['Morning', 'Afternoon', 'Evening', 'Weekends'],
        required: true,
    },
    method: {
        type: String,
        enum: ['Online', 'Physical', 'Both'],
        required: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    photo: { type: String },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', default: [] }],
    comments: [{ type: String }],
    acceptedCount: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('LearnSkill', learnSkillSchema);
import mongoose from 'mongoose';

const teachSkillSchema = new mongoose.Schema({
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
    description: {
        type: String,
        required: true,
    },
    availableTimes: {
        type: [String],
        enum: ['Morning', 'Afternoon', 'Evening', 'Weekends'],
        required: true,
    },
    method: {
        type: String,
        enum: ['Online', 'Physical', 'Both'],
        required: true,
    },
    dOfTeaching: {
        type: String,
        required: true,
    },
    sessionDuration: {
        type: String,
        required: true,
    },
    isFree: {
        type: String,
        enum: ['Free', 'Paid'],
        required: true,
    },
    cost: {
        type: Number,
        required: function () {
            return this.isFree === 'Paid';
        },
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

export default mongoose.model('TeachSkill', teachSkillSchema);
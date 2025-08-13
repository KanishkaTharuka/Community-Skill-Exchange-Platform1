import mongoose from 'mongoose';

const CartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    items: [
        {
            skillId: {
                type: mongoose.Schema.Types.ObjectId,
                required: true,
                refPath: 'items.skillType',
            },
            skillType: {
                type: String,
                required: true,
                enum: ['TeachSkill', 'LearnSkill'],
            },
            skillName: {
                type: String,
                required: true,
            },
            photo: {
                type: String,
            },
            category: {
                type: String,
                required: true,
            },
            user: {
                username: {
                    type: String,
                    required: true,
                },
                photo: {
                    type: String,
                },
            },
            cost: {
                type: Number,
                required: true,
                default: 0,
            },
        },
    ],
}, { timestamps: true });

const Cart = mongoose.model('Cart', CartSchema);
export default Cart;
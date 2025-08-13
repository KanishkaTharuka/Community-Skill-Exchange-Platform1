import Cart from '../models/Cart.js';
import TeachSkill from '../models/TeachSkill.js';
import LearnSkill from '../models/LearnSkill.js';

// Add to Cart
export const addToCart = async (req, res) => {
    const userId = req.user.id; // From auth middleware
    const { skillId, skillType } = req.body;

    try {
        // Validate skillType
        if (!['TeachSkill', 'LearnSkill'].includes(skillType)) {
            return res.status(400).json({ msg: 'Invalid skill type' });
        }

        // Find the skill
        const SkillModel = skillType === 'TeachSkill' ? TeachSkill : LearnSkill;
        const skill = await SkillModel.findById(skillId).populate('user', 'username photo');
        if (!skill) {
            return res.status(404).json({ msg: 'Skill not found' });
        }

        // Find or create cart for the user
        let cart = await Cart.findOne({ user: userId });
        if (!cart) {
            cart = new Cart({ user: userId, items: [] });
        }

        // Check if skill already exists in cart
        const skillExists = cart.items.find(item => item.skillId.toString() === skillId);
        if (skillExists) {
            return res.status(400).json({ msg: 'Skill already in cart' });
        }

        // Add skill to cart
        const cartItem = {
            skillId: skill._id,
            skillType,
            skillName: skill.skillName,
            photo: skill.photo,
            category: skill.category,
            user: {
                username: skill.user.username,
                photo: skill.user.photo,
            },
            cost: skillType === 'TeachSkill' ? (skill.isFree === 'Free' ? 0 : skill.cost) : 0,
        };

        cart.items.push(cartItem);
        await cart.save();

        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Get Cart
export const getCart = async (req, res) => {
    const userId = req.user.id;

    try {
        const cart = await Cart.findOne({ user: userId });
        if (!cart) {
            return res.json({ user: userId, items: [] });
        }

        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Remove from Cart
export const removeFromCart = async (req, res) => {
    const userId = req.user.id;
    const { skillId } = req.params;

    try {
        const cart = await Cart.findOne({ user: userId });
        if (!cart) {
            return res.status(404).json({ msg: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.skillId.toString() !== skillId);
        await cart.save();

        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Clear Cart
export const clearCart = async (req, res) => {
    const userId = req.user.id;

    try {
        const cart = await Cart.findOne({ user: userId });
        if (!cart) {
            return res.json({ user: userId, items: [] });
        }

        cart.items = [];
        await cart.save();

        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
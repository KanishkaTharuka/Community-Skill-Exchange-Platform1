import PropTypes from 'prop-types';
import { FaTrash } from 'react-icons/fa';

const CartItem = ({ item, onRemove }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4 border border-gray-100">
            {item.photo && (
                <img
                    src={`${process.env.REACT_APP_API_URL}${item.photo}`}
                    alt={`${item.skillName} photo`}
                    className="w-24 h-24 object-cover rounded-md"
                    loading="lazy"
                    onError={(e) => (e.target.src = '/placeholder.jpg')}
                />
            )}
            <div className="flex-grow">
                <h3 className="text-lg font-semibold text-gray-800">{item.skillName}</h3>
                <p className="text-sm text-gray-600">
                    <span className="font-medium">Category:</span> {item.category}
                </p>
                <p className="text-sm text-gray-600">
                    <span className="font-medium">Type:</span> {item.skillType === 'TeachSkill' ? 'Teach' : 'Learn'}
                </p>
                <p className="text-sm text-gray-600">
                    <span className="font-medium">Posted by:</span> {item.user.username}
                </p>
                {item.skillType === 'TeachSkill' && (
                    <p className="text-sm text-gray-600">
                        <span className="font-medium">Cost:</span> ${item.cost}
                    </p>
                )}
            </div>
            <button
                onClick={() => onRemove(item.skillId)} // Use skillId instead of _id
                className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                aria-label={`Remove ${item.skillName} from cart`}
            >
                <FaTrash />
            </button>
        </div>
    );
};

CartItem.propTypes = {
    item: PropTypes.shape({
        skillId: PropTypes.string.isRequired, // Updated to skillId
        skillName: PropTypes.string.isRequired,
        skillType: PropTypes.string.isRequired, // Updated to skillType
        photo: PropTypes.string,
        category: PropTypes.string.isRequired,
        user: PropTypes.shape({
            username: PropTypes.string.isRequired,
            photo: PropTypes.string,
        }).isRequired,
        cost: PropTypes.number.isRequired,
    }).isRequired,
    onRemove: PropTypes.func.isRequired,
};

export default CartItem;
import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaHeart, FaRegHeart, FaComment, FaShoppingCart, FaShare } from 'react-icons/fa';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const SkillDisplay = ({ skills, error, onLike, onComment, likedSkills, setLikedSkills }) => {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [imageSize, setImageSize] = useState('medium');
    const [commentInput, setCommentInput] = useState({});
    const [commentVisible, setCommentVisible] = useState({});
    const [actionError, setActionError] = useState('');
    const navigate = useNavigate();

    const handleLike = async (skillId, skillType) => {
        try {
            console.log(`Liking skill ID: ${skillId}, Type: ${skillType}`);
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/skills/${skillId}/like`,
                { skillType },
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );
            if (onLike) onLike(skillId, skillType, res.data.likes, setLikedSkills);
            setActionError('');
            console.log(`Liked skill ${skillId}:`, res.data);
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Error liking skill';
            setActionError(errorMsg);
            console.error('Like failed:', errorMsg, err.response?.data);
        }
    };

    const handleCommentSubmit = async (skillId, skillType) => {
        if (!commentInput[skillId] || !commentInput[skillId].trim()) return;
        try {
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/skills/${skillId}/comment`,
                { comment: commentInput[skillId], skillType },
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );
            if (onComment) onComment(skillId, skillType, res.data.comment);
            setCommentInput(prev => ({ ...prev, [skillId]: '' })); // Clear input for this skill only
            setActionError('');
            console.log(`Commented on skill ${skillId}:`, res.data);
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Error adding comment';
            setActionError(errorMsg);
            console.error('Comment failed:', errorMsg, err.response?.data);
        }
    };

    const toggleCommentSection = (skillId) => {
        setCommentVisible(prev => ({ ...prev, [skillId]: !prev[skillId] }));
    };

    const handleAddToCart = async (skill) => {
        try {
            console.log(`Attempting to add skill ${skill._id} to cart, Type: ${skill.type}`);
            const skillType = skill.type === 'teach' ? 'TeachSkill' : 'LearnSkill';
            const token = localStorage.getItem('token');
            if (!token) throw new Error('No authentication token found');

            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/cart/add`,
                { skillId: skill._id, skillType },
                { headers: { 'x-auth-token': token }, timeout: 10000 }
            );
            console.log('Add to cart response:', res.status, res.data);
            if (res.status === 200) {
                alert(`${skill.skillName} has been added to your cart!`);
                navigate('/cart');
            } else {
                throw new Error(`Unexpected response status: ${res.status}`);
            }
        } catch (err) {
            const errorMsg = err.response?.data?.msg || err.message || 'Error adding to cart';
            setActionError(errorMsg);
            console.error('Add to cart failed:', errorMsg, {
                response: err.response?.data,
                status: err.response?.status,
                message: err.message,
            });
        }
    };

    const handleShare = (skillId) => {
        alert(`Share skill ${skillId}! (Demo)`);
    };

    const getImageSizeClasses = () => {
        switch (imageSize) {
            case 'small':
                return 'w-full sm:w-64 h-32 sm:h-48';
            case 'medium':
                return 'w-full sm:w-80 md:w-96 h-48 sm:h-64';
            case 'large':
                return 'w-full sm:w-96 md:w-[500px] h-64 sm:h-80';
            default:
                return 'w-full sm:w-80 md:w-96 h-48 sm:h-64';
        }
    };

    const filteredSkills = [
        ...skills.teachSkills.map(skill => ({ ...skill, type: 'teach' })),
        ...skills.learnSkills.map(skill => ({ ...skill, type: 'learn' })),
    ].filter(skill => {
        const matchesFilter = filter === 'all' || skill.type === filter;
        const matchesSearch =
            skill.skillName.toLowerCase().includes(search.toLowerCase()) ||
            skill.category.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Available Skills</h2>
            {error && (
                <p className="text-red-600 mb-6 text-center text-sm font-medium" role="alert">
                    {error}
                </p>
            )}
            {actionError && (
                <p className="text-red-600 mb-6 text-center text-sm font-medium" role="alert">
                    {actionError}
                </p>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm">
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-700"
                    aria-label="Filter by skill type"
                >
                    <option value="all">All Skills</option>
                    <option value="teach">Teach Skills</option>
                    <option value="learn">Learn Skills</option>
                </select>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by skill name or category"
                    className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-700 flex-grow"
                    aria-label="Search skills"
                />
                <select
                    value={imageSize}
                    onChange={(e) => setImageSize(e.target.value)}
                    className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-700"
                    aria-label="Select image size"
                >
                    <option value="small">Small Images</option>
                    <option value="medium">Medium Images</option>
                    <option value="large">Large Images</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredSkills.length > 0 ? (
                    filteredSkills.map(skill => (
                        <div
                            key={`${skill.type}-${skill._id}`}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100"
                            aria-label={`${skill.type === 'teach' ? 'Teach' : 'Learn'} Skill: ${skill.skillName}`}
                        >
                            {skill.photo && (
                                <div className="relative">
                                    <Link to={`/skill/${skill._id}?type=${skill.type}`}>
                                        <img
                                            src={`${process.env.REACT_APP_API_URL}${skill.photo}`}
                                            alt={`${skill.skillName} photo`}
                                            className={`${getImageSizeClasses()} object-cover w-full cursor-pointer hover:opacity-90 transition-opacity`}
                                            loading="lazy"
                                            onError={(e) => (e.target.src = '/placeholder.jpg')}
                                        />
                                    </Link>
                                    <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
                                        <span
                                            className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                                skill.type === 'teach'
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : 'bg-purple-100 text-purple-800'
                                            }`}
                                        >
                                            {skill.type === 'teach' ? 'Teach' : 'Learn'}
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div className="p-5 flex-grow flex flex-col">
                                <div className="flex items-center gap-3 mb-4">
                                    {skill.user.photo ? (
                                        <img
                                            src={`${process.env.REACT_APP_API_URL}${skill.user.photo}`}
                                            alt={`${skill.user.username}'s Profile Image`}
                                            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                                            onError={(e) => {
                                                console.log(
                                                    `Failed to load profile image for ${skill.user.username}`
                                                );
                                                e.target.src = '/placeholder.jpg';
                                            }}
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                            {skill.user.username.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {skill.user.username}
                                        </p>
                                        <p className="text-xs text-gray-500">{skill.category}</p>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                                    {skill.skillName}
                                </h3>

                                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                    {skill.type === 'teach' ? skill.description : skill.learningGoal}
                                </p>

                                <div className="mt-auto pt-3 border-t border-gray-100">
                                    <p className="text-xs text-gray-500">
                                        Posted on{' '}
                                        {skill.type === 'teach'
                                            ? new Date(skill.availableTimes[0]).toLocaleDateString()
                                            : new Date(skill.startDate).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                                <button
                                    onClick={() => handleLike(skill._id, skill.type)}
                                    className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-red-500 transition-colors"
                                    aria-label={likedSkills[skill._id] ? 'Unlike skill' : 'Like skill'}
                                    disabled={likedSkills[skill._id]}
                                >
                                    {likedSkills[skill._id] ? (
                                        <FaHeart className="text-red-500" />
                                    ) : (
                                        <FaRegHeart />
                                    )}
                                    <span>{skill.likes?.length || 0}</span>
                                </button>

                                <div className="relative">
                                    <button
                                        onClick={() => toggleCommentSection(skill._id)}
                                        className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-blue-500 transition-colors"
                                    >
                                        <FaComment />
                                        <span>Comment</span>
                                    </button>
                                    {commentVisible[skill._id] && (
                                        <div className="mt-2">
                                            {skill.comments && skill.comments.length > 0 && (
                                                <div className="text-xs text-gray-600 mb-2 max-h-20 overflow-y-auto">
                                                    {skill.comments.map((comment, index) => (
                                                        <p
                                                            key={`${skill._id}-comment-${index}`}
                                                            className="bg-gray-100 p-1 rounded mb-1"
                                                        >
                                                            {comment}
                                                        </p>
                                                    ))}
                                                </div>
                                            )}
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={commentInput[skill._id] || ''}
                                                    onChange={(e) =>
                                                        setCommentInput(prev => ({
                                                            ...prev,
                                                            [skill._id]: e.target.value,
                                                        }))
                                                    }
                                                    placeholder="Add comment..."
                                                    className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                />
                                                <button
                                                    onClick={() => handleCommentSubmit(skill._id, skill.type)}
                                                    className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                                                >
                                                    Submit
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>

                             
                                    <button
                                        onClick={() => handleAddToCart(skill)}
                                        className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
                                    >
                                        <FaShoppingCart />
                                        <span>Add to Cart</span>
                                    </button>
                            

                                <button
                                    onClick={() => handleShare(skill._id)}
                                    className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-purple-500 transition-colors"
                                >
                                    <FaShare />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-12 text-center">
                        <p className="text-gray-500 text-lg">No skills match your criteria</p>
                        <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search term</p>
                    </div>
                )}
            </div>
        </div>
    );
};

SkillDisplay.propTypes = {
    skills: PropTypes.shape({
        teachSkills: PropTypes.arrayOf(
            PropTypes.shape({
                _id: PropTypes.string.isRequired,
                skillName: PropTypes.string.isRequired,
                category: PropTypes.string.isRequired,
                description: PropTypes.string.isRequired,
                availableTimes: PropTypes.arrayOf(PropTypes.string).isRequired,
                method: PropTypes.string.isRequired,
                dOfTeaching: PropTypes.string.isRequired,
                sessionDuration: PropTypes.string.isRequired,
                isFree: PropTypes.string.isRequired,
                cost: PropTypes.number,
                photo: PropTypes.string,
                user: PropTypes.shape({
                    username: PropTypes.string.isRequired,
                    photo: PropTypes.string,
                }).isRequired,
                likes: PropTypes.arrayOf(PropTypes.string),
                comments: PropTypes.arrayOf(PropTypes.string),
            })
        ).isRequired,
        learnSkills: PropTypes.arrayOf(
            PropTypes.shape({
                _id: PropTypes.string.isRequired,
                skillName: PropTypes.string.isRequired,
                category: PropTypes.string.isRequired,
                learningGoal: PropTypes.string.isRequired,
                preferredTimes: PropTypes.arrayOf(PropTypes.string).isRequired,
                method: PropTypes.string.isRequired,
                startDate: PropTypes.string.isRequired,
                photo: PropTypes.string,
                user: PropTypes.shape({
                    username: PropTypes.string.isRequired,
                    photo: PropTypes.string,
                }).isRequired,
                likes: PropTypes.arrayOf(PropTypes.string),
                comments: PropTypes.arrayOf(PropTypes.string),
            })
        ).isRequired,
    }).isRequired,
    error: PropTypes.string.isRequired,
    onLike: PropTypes.func,
    onComment: PropTypes.func,
    likedSkills: PropTypes.object.isRequired,
    setLikedSkills: PropTypes.func.isRequired,
};

SkillDisplay.defaultProps = {
    onLike: () => {},
    onComment: () => {},
};

export default SkillDisplay;
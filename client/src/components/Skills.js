import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import axios from 'axios';
import { FaHeart, FaComment } from 'react-icons/fa'; // Add icons for better UI

const Skills = ({ skills, openTeachSkillModal, openLearnSkillModal, onLike, onComment }) => {
    const [filter, setFilter] = useState('all'); // State for filtering skills
    const [commentInput, setCommentInput] = useState({}); // State for comment input per skill
    const [commentVisible, setCommentVisible] = useState({}); // State to toggle comment visibility

    const handleLike = async (skillId, skillType) => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/skills/${skillId}/like`, {
                skillType, // Pass skillType in the request body
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            if (onLike) onLike(skillId, skillType, res.data.likes); // Callback to update parent state
            console.log(`Liked skill ${skillId}:`, res.data);
        } catch (err) {
            console.error('Like failed:', err.response?.data?.msg || 'Error liking skill');
        }
    };

    const handleCommentSubmit = async (skillId, skillType) => {
        if (!commentInput[skillId] || !commentInput[skillId].trim()) return;
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/skills/${skillId}/comment`, {
                comment: commentInput[skillId],
                skillType, // Pass skillType in the request body
            }, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            if (onComment) onComment(skillId, skillType, res.data.comment); // Callback to update parent state
            console.log(`Commented on skill ${skillId}:`, res.data);
            setCommentInput(prev => ({ ...prev, [skillId]: '' })); // Reset input
        } catch (err) {
            console.error('Comment failed:', err.response?.data?.msg || 'Error adding comment');
        }
    };

    const toggleCommentSection = (skillId) => {
        setCommentVisible(prev => ({ ...prev, [skillId]: !prev[skillId] }));
    };

    // Combine and filter skills based on the selected filter
    const filteredSkills = [
        ...skills.teachSkills.map(skill => ({ ...skill, type: 'teach' })),
        ...skills.learnSkills.map(skill => ({ ...skill, type: 'learn' })),
    ].filter(skill => filter === 'all' || skill.type === filter);

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">Your Skills</h3>

            {/* Filter Dropdown and Add Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
                <div className="flex space-x-4 mb-4 sm:mb-0">
                    <Link
                        to="/add-teach-skill"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
                    >
                        Add Teach Skill
                    </Link>
                    <Link
                        to="/add-learn-skill"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
                    >
                        Add Learn Skill
                    </Link>
                </div>
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-700"
                    aria-label="Filter by skill type"
                >
                    <option value="all">All Skills</option>
                    <option value="teach">Teach Skills</option>
                    <option value="learn">Learn Skills</option>
                    <option value="hide">Hide Skills</option>
                </select>
            </div>

            {/* Skills Grid */}
            {filteredSkills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredSkills.map(skill => (
                        <div
                            key={`${skill.type}-${skill._id}`}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                        >
                            {/* Skill Photo */}
                            {skill.photo && (
                                <div className="relative">
                                    <img
                                        src={`${process.env.REACT_APP_API_URL}${skill.photo}`}
                                        alt={`${skill.skillName} photo`}
                                        className="w-full h-48 object-cover rounded-t-2xl"
                                        loading="lazy"
                                        onError={(e) => (e.target.src = '/placeholder.jpg')}
                                    />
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

                            {/* Card Content */}
                            <div className="p-5 flex flex-col">
                                <h5 className="text-xl font-bold text-gray-900 mb-3">{skill.skillName}</h5>
                                <div className="space-y-2 text-sm text-gray-600 mb-4">
                                    <p><span className="font-medium">Category:</span> {skill.category}</p>
                                    <p><span className="font-medium">Status:</span> {skill.status}</p>
                                    {skill.type === 'teach' ? (
                                        <>
                                            <p><span className="font-medium">Description:</span> {skill.description}</p>
                                            <p><span className="font-medium">Available Times:</span> {skill.availableTimes.join(', ')}</p>
                                            <p><span className="font-medium">Method:</span> {skill.method}</p>
                                            <p><span className="font-medium">Days of Teaching:</span> {skill.dOfTeaching}</p>
                                            <p><span className="font-medium">Session Duration:</span> {skill.sessionDuration}</p>
                                            <p><span className="font-medium">Cost:</span> {skill.isFree === 'Free' ? 'Free' : `$${skill.cost}`}</p>
                                        </>
                                    ) : (
                                        <>
                                            <p><span className="font-medium">Learning Goal:</span> {skill.learningGoal}</p>
                                            <p><span className="font-medium">Preferred Times:</span> {skill.preferredTimes.join(', ')}</p>
                                            <p><span className="font-medium">Method:</span> {skill.method}</p>
                                            <p><span className="font-medium">Start Date:</span> {new Date(skill.startDate).toLocaleDateString()}</p>
                                        </>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-4">
                                    {/* Like Button */}
                                    <button
                                        onClick={() => handleLike(skill._id, skill.type)}
                                        className="flex items-center px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                                    >
                                        <FaHeart className="mr-1" /> {skill.likes?.length || skill.likes || 0}
                                    </button>

                                    {/* Comment Toggle Button */}
                                    <button
                                        onClick={() => toggleCommentSection(skill._id)}
                                        className="flex items-center px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200"
                                    >
                                        <FaComment className="mr-1" /> {commentVisible[skill._id] ? 'Hide Comments' : 'Show Comments'}
                                    </button>

                                    {/* Edit Button for Pending Skills */}
                                    {skill.status === 'pending' && (
                                        <button
                                            onClick={() =>
                                                skill.type === 'teach'
                                                    ? openTeachSkillModal(skill)
                                                    : openLearnSkillModal(skill)
                                            }
                                            className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-200"
                                        >
                                            Edit
                                        </button>
                                    )}
                                </div>

                                {/* Comment Section */}
                                {commentVisible[skill._id] && (
                                    <div className="mt-4">
                                        <div className="mb-2 flex gap-2">
                                            <input
                                                type="text"
                                                value={commentInput[skill._id] || ''}
                                                onChange={(e) => setCommentInput(prev => ({ ...prev, [skill._id]: e.target.value }))}
                                                placeholder="Add a comment..."
                                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                            />
                                            <button
                                                onClick={() => handleCommentSubmit(skill._id, skill.type)}
                                                className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-200 text-sm"
                                            >
                                                Comment
                                            </button>
                                        </div>
                                        {skill.comments && skill.comments.length > 0 ? (
                                            <div className="text-sm text-gray-700 max-h-32 overflow-y-auto">
                                                {skill.comments.map((comment, index) => (
                                                    <p key={index} className="bg-gray-50 p-2 rounded mb-1">{comment}</p>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-500">No comments yet.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 text-center">No skills added</p>
            )}
        </div>
    );
};

Skills.propTypes = {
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
                status: PropTypes.string.isRequired,
                photo: PropTypes.string,
                likes: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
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
                status: PropTypes.string.isRequired,
                photo: PropTypes.string,
                likes: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
                comments: PropTypes.arrayOf(PropTypes.string),
            })
        ).isRequired,
    }).isRequired,
    openTeachSkillModal: PropTypes.func.isRequired,
    openLearnSkillModal: PropTypes.func.isRequired,
    onLike: PropTypes.func,
    onComment: PropTypes.func,
};

Skills.defaultProps = {
    onLike: () => {},
    onComment: () => {},
};

export default Skills;
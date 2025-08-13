import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaTrashAlt, FaComment, FaRegHeart, FaHeart } from 'react-icons/fa';

const SkillList = ({ skills, loading, handleSkillAction, handleDeleteSkill }) => {
    const [commentVisible, setCommentVisible] = useState({});

    if (loading) {
        return <p className="text-gray-500 text-center py-8">Loading skills...</p>;
    }

    const toggleCommentSection = (skillId) => {
        setCommentVisible(prev => ({ ...prev, [skillId]: !prev[skillId] }));
    };

    return (
        <div className="mt-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Skills Marketplace</h3>
            {skills.teachSkills.length === 0 && skills.learnSkills.length === 0 ? (
                <p className="text-gray-500 text-center py-12">No skills available yet</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.teachSkills.map(skill => (
                        <div 
                            key={`teach-${skill._id}`} 
                            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-xl font-bold text-gray-800">{skill.skillName}</h4>
                                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                                    Teach
                                </span>
                            </div>
                            
                            {skill.photo && (
                                <img
                                    src={`${process.env.REACT_APP_API_URL}${skill.photo}`}
                                    alt={`${skill.skillName} photo`}
                                    className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                                    loading="lazy"
                                />
                            )}
                            
                            <div className="space-y-3 text-sm text-gray-700 mb-6">
                                <p><span className="font-semibold text-gray-900">Category:</span> {skill.category}</p>
                                <p><span className="font-semibold text-gray-900">Description:</span> {skill.description}</p>
                                <p><span className="font-semibold text-gray-900">Available Times:</span> {skill.availableTimes.join(', ')}</p>
                                <p><span className="font-semibold text-gray-900">Method:</span> {skill.method}</p>
                                <p><span className="font-semibold text-gray-900">Cost:</span> {skill.isFree === 'Free' ? (
                                    <span className="text-green-600 font-bold">Free</span>
                                ) : (
                                    <span className="text-purple-600 font-bold">${skill.cost}</span>
                                )}</p>
                                <p className="text-xs text-gray-500">Posted by: {skill.user.username}</p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                <div className="flex items-center space-x-2">
                                    <button 
                                        className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors"
                                        aria-label="Like"
                                    >
                                        {skill.likes?.length ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                                        <span className="text-sm">{skill.likes?.length || 0}</span>
                                    </button>
                                    
                                    <button
                                        onClick={() => toggleCommentSection(skill._id)}
                                        className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors"
                                        aria-label={`View comments for ${skill.skillName}`}
                                    >
                                        <FaComment />
                                        <span className="text-sm">{skill.comments?.length || 0}</span>
                                    </button>
                                    <button
                                        onClick={() => handleDeleteSkill(skill._id)}
                                        className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                        aria-label={`Delete ${skill.skillName}`}
                                    >
                                        <FaTrashAlt size={14} />
                                    </button>
                                  
                                </div>
                                 </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">

                                <div className="flex space-x-2">
                                    {skill.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleSkillAction(skill._id, 'approve')}
                                                className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-full text-xs font-semibold transition-colors shadow-sm"
                                                aria-label={`Approve ${skill.skillName}`}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleSkillAction(skill._id, 'reject')}
                                                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-full text-xs font-semibold transition-colors shadow-sm"
                                                aria-label={`Reject ${skill.skillName}`}
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                    
                                    
                                </div>
                            </div>

                            {commentVisible[skill._id] && (
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <h5 className="text-sm font-semibold text-gray-700 mb-2">Comments</h5>
                                    {skill.comments && skill.comments.length > 0 ? (
                                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                                            {skill.comments.map((comment, index) => (
                                                <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                                                    <p className="text-gray-700">{comment}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-500 italic">No comments yet.</p>
                                    )}
                                </div>
                            )}

                            {skill.status !== 'pending' && (
                                <div className="mt-3 text-right">
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                                        skill.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                        {skill.status}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}

                    {skills.learnSkills.map(skill => (
                        <div 
                            key={`learn-${skill._id}`} 
                            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-xl font-bold text-gray-800">{skill.skillName}</h4>
                                <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-semibold rounded-full">
                                    Learn
                                </span>
                            </div>
                            
                            {skill.photo && (
                                <img
                                    src={`${process.env.REACT_APP_API_URL}${skill.photo}`}
                                    alt={`${skill.skillName} photo`}
                                    className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
                                    loading="lazy"
                                />
                            )}
                            
                            <div className="space-y-3 text-sm text-gray-700 mb-6">
                                <p><span className="font-semibold text-gray-900">Category:</span> {skill.category}</p>
                                <p><span className="font-semibold text-gray-900">Learning Goal:</span> {skill.learningGoal}</p>
                                <p><span className="font-semibold text-gray-900">Preferred Times:</span> {skill.preferredTimes.join(', ')}</p>
                                <p><span className="font-semibold text-gray-900">Start Date:</span> {new Date(skill.startDate).toLocaleDateString()}</p>
                                <p className="text-xs text-gray-500">Posted by: {skill.user.username}</p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                <div className="flex items-center space-x-2">
                                    <button 
                                        className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors"
                                        aria-label="Like"
                                    >
                                        {skill.likes?.length ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                                        <span className="text-sm">{skill.likes?.length || 0}</span>
                                    </button>
                                    
                                    <button
                                        onClick={() => toggleCommentSection(skill._id)}
                                        className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors"
                                        aria-label={`View comments for ${skill.skillName}`}
                                    >
                                        <FaComment />
                                        <span className="text-sm">{skill.comments?.length || 0}</span>
                                    </button>
                                    <button
                                        onClick={() => handleDeleteSkill(skill._id)}
                                        className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                        aria-label={`Delete ${skill.skillName}`}
                                    >
                                        <FaTrashAlt size={14} />
                                    </button>
                                </div>
                                </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">

                                <div className="flex space-x-2">
                                    {skill.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleSkillAction(skill._id, 'approve')}
                                                className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-full text-xs font-semibold transition-colors shadow-sm"
                                                aria-label={`Approve ${skill.skillName}`}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleSkillAction(skill._id, 'reject')}
                                                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-full text-xs font-semibold transition-colors shadow-sm"
                                                aria-label={`Reject ${skill.skillName}`}
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                    
                                </div>
                            </div>

                            {commentVisible[skill._id] && (
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <h5 className="text-sm font-semibold text-gray-700 mb-2">Comments</h5>
                                    {skill.comments && skill.comments.length > 0 ? (
                                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                                            {skill.comments.map((comment, index) => (
                                                <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                                                    <p className="text-gray-700">{comment}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-500 italic">No comments yet.</p>
                                    )}
                                </div>
                            )}

                            {skill.status !== 'pending' && (
                                <div className="mt-3 text-right">
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                                        skill.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                        {skill.status}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

SkillList.propTypes = {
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
                user: PropTypes.shape({
                    username: PropTypes.string.isRequired,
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
                status: PropTypes.string.isRequired,
                photo: PropTypes.string,
                user: PropTypes.shape({
                    username: PropTypes.string.isRequired,
                }).isRequired,
                likes: PropTypes.arrayOf(PropTypes.string),
                comments: PropTypes.arrayOf(PropTypes.string),
            })
        ).isRequired,
    }).isRequired,
    loading: PropTypes.bool.isRequired,
    handleSkillAction: PropTypes.func.isRequired,
    handleDeleteSkill: PropTypes.func.isRequired,
};

export default SkillList;
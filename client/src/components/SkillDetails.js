import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { FaHeart } from 'react-icons/fa';
import MessagingPopup from './MessagingPopup';

const SkillDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const skillType = query.get('type');
    const [skill, setSkill] = useState(null);
    const [error, setError] = useState('');
    const [isMessagingOpen, setIsMessagingOpen] = useState(false);
    const [newComment, setNewComment] = useState('');

    useEffect(() => {
        const fetchSkillDetails = async () => {
            try {
                console.log(`Fetching skill from: ${process.env.REACT_APP_API_URL}/skills/${skillType === 'teach' ? 'teachSkills' : 'learnSkills'}/${id}?type=${skillType}`);
                const res = await axios.get(
                    `${process.env.REACT_APP_API_URL}/skills/${skillType === 'teach' ? 'teachSkills' : 'learnSkills'}/${id}`,
                    {
                        headers: { 'x-auth-token': localStorage.getItem('token') },
                        params: { type: skillType },
                    }
                );
                setSkill(res.data);
                setError('');
            } catch (err) {
                const errorMsg = err.response?.data?.msg || 'Error fetching skill details';
                setError(errorMsg);
                console.error('Fetch skill details failed:', errorMsg, err.response?.data, err);
            }
        };

        if (id && skillType) {
            fetchSkillDetails();
        } else {
            setError('Invalid skill ID or type');
        }
    }, [id, skillType]);

    const handleOpenMessaging = () => {
        localStorage.setItem('lastReceiverId', skill.user._id);
        setIsMessagingOpen(true);
    };

    const handleCloseMessaging = () => {
        setIsMessagingOpen(false);
    };

    const handleAcceptSkill = async () => {
        try {
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/skills/accept`,
                { skillId: id, skillType },
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );
            setSkill((prev) => ({
                ...prev,
                acceptedCount: (prev.acceptedCount || 0) + 1, // Increment accepted count locally
            }));
            alert('Skill accepted! Notification sent to the user.');
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Failed to accept skill';
            setError(errorMsg);
            console.error('Accept skill failed:', errorMsg, err);
        }
    };

    const handleAddComment = async () => {
        if (!newComment.trim()) return;
        try {
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/skills/${id}/comment`,
                { comment: newComment, skillType },
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );
            setSkill((prev) => ({
                ...prev,
                comments: [...(prev.comments || []), res.data.comment],
            }));
            setNewComment('');
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Failed to add comment';
            setError(errorMsg);
            console.error('Add comment failed:', errorMsg, err);
        }
    };

    if (error) {
        return (
            <div className="max-w-4xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
                <p className="text-red-600 text-center">{error}</p>
                <Link to="/" className="block text-center mt-4 text-blue-600 hover:underline">
                    Back to Skills
                </Link>
            </div>
        );
    }

    if (!skill) {
        return (
            <div className="max-w-4xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
                <p className="text-gray-600 text-center">Loading...</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto mt-8 px-4 sm:px-6 lg:px-8">
            <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">
                ← Back to Skills
            </Link>
            
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Side - Profile Details */}
                <div className="lg:w-1/4">
                    <div className="bg-white rounded-2xl shadow-md p-6 sticky top-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-2">Posted By</h3>
                        <div className="flex flex-col items-center text-center">
                            {skill.user.photo ? (
                                <img
                                    src={`${process.env.REACT_APP_API_URL}${skill.user.photo}`}
                                    alt={`${skill.user.username}'s Profile Image`}
                                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg mb-4"
                                    onError={(e) => (e.target.src = '/placeholder.jpg')}
                                />
                            ) : (
                                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-3xl mb-4 shadow-lg">
                                    {skill.user.username.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <div>
                                <p className="text-xl font-bold text-gray-900">{skill.user.username}</p>
                                <p className="text-gray-500 text-sm mt-1">User ID: {skill.user._id}</p>
                                
                                <div className="mt-6 w-full">
                                    <div className="flex items-center justify-center gap-2 mb-4">
                                        <div className="bg-blue-100 px-3 py-1 rounded-full text-blue-800 text-sm font-medium">
                                            <FaHeart className="inline mr-1 text-red-500" />
                                            {skill.likes?.length || 0} Likes
                                        </div>
                                        <div className="bg-green-100 px-3 py-1 rounded-full text-green-800 text-sm font-medium">
                                            {skill.acceptedCount || 0} Accepted
                                        </div>
                                    </div>
                                    
                                    <button
                                        onClick={handleOpenMessaging}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 mb-2"
                                    >
                                        Message User
                                    </button>
                                    <button
                                        onClick={handleAcceptSkill}
                                        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                                    >
                                        Accept Skill
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Skill Details */}
                <div className="lg:w-3/4">
                    <div className="bg-white rounded-2xl shadow-md p-6">
                        {skill.photo && (
                            <img
                                src={`${process.env.REACT_APP_API_URL}${skill.photo}`}
                                alt={`${skill.skillName} photo`}
                                className="w-full h-80 object-cover rounded-lg mb-6 shadow-md"
                                onError={(e) => (e.target.src = '/placeholder.jpg')}
                            />
                        )}

                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-3xl font-bold text-gray-900">{skill.skillName}</h2>
                            <span className="px-4 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
                                {skillType === 'teach' ? 'Teaching' : 'Learning'}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Category</h4>
                                    <p className="text-lg text-gray-800">{skill.category}</p>
                                </div>

                                {skillType === 'teach' ? (
                                    <>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Description</h4>
                                            <p className="text-lg text-gray-800">{skill.description}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Method</h4>
                                            <p className="text-lg text-gray-800">{skill.method}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Cost</h4>
                                            <p className="text-lg font-medium text-gray-800">
                                                {skill.isFree === 'Free' ? (
                                                    <span className="text-green-600">Free</span>
                                                ) : (
                                                    <span>${skill.cost}</span>
                                                )}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Learning Goal</h4>
                                            <p className="text-lg text-gray-800">{skill.learningGoal}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Method</h4>
                                            <p className="text-lg text-gray-800">{skill.method}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Start Date</h4>
                                            <p className="text-lg text-gray-800">
                                                {new Date(skill.startDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                                        {skillType === 'teach' ? 'Available Times' : 'Preferred Times'}
                                    </h4>
                                    <ul className="space-y-2">
                                        {(skillType === 'teach' ? skill.availableTimes : skill.preferredTimes).map((time, index) => (
                                            <li key={index} className="text-lg text-gray-800">
                                                {new Date(time).toLocaleString()}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {skillType === 'teach' && (
                                    <>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Duration of Teaching</h4>
                                            <p className="text-lg text-gray-800">{skill.dOfTeaching}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Session Duration</h4>
                                            <p className="text-lg text-gray-800">{skill.sessionDuration}</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Comments</h3>
                            {skill.comments && skill.comments.length > 0 ? (
                                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                                    {skill.comments.map((comment, index) => (
                                        <div
                                            key={index}
                                            className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                                        >
                                            <p className="text-gray-800">{comment}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 italic">No comments yet. Be the first to comment!</p>
                            )}
                            {/* <div className="mt-4">
                                <textarea
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    rows="3"
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                    placeholder="Add a comment..."
                                ></textarea>
                                <button
                                    onClick={handleAddComment}
                                    className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                                >
                                    Submit Comment
                                </button>
                            </div> */}
                        </div>

                        <div className="mt-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add a Comment</h3>
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Write your comment here..."
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            ></textarea>
                            <button
                                onClick={handleAddComment}
                                className="mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                            >
                                Submit Comment
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <MessagingPopup
                isOpen={isMessagingOpen}
                onClose={handleCloseMessaging}
                receiverId={skill.user._id}
                receiverUsername={skill.user.username}
            />
        </div>
    );
};

export default SkillDetails;
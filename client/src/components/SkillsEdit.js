// client/src/components/SkillsEdit.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';

const SkillsEdit = ({
    showTeachSkillModal,
    setShowTeachSkillModal,
    showLearnSkillModal,
    setShowLearnSkillModal,
    selectedSkill,
    setSelectedSkill,
    teachSkillForm,
    setTeachSkillForm,
    learnSkillForm,
    setLearnSkillForm,
    setSkills,
    setError,
    navigate,
}) => {
    const [teachPreview, setTeachPreview] = useState(null); // Preview for Teach Skill photo
    const [learnPreview, setLearnPreview] = useState(null); // Preview for Learn Skill photo
    const [photoError, setPhotoError] = useState(''); // Photo-specific error

    const handleTeachSkillEdit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            Object.keys(teachSkillForm).forEach(key => {
                if (key === 'availableTimes') {
                    data.append(key, teachSkillForm[key].join(','));
                } else if (teachSkillForm[key] !== null && teachSkillForm[key] !== undefined) {
                    data.append(key, teachSkillForm[key]);
                }
            });
            const res = await axios.put(`${process.env.REACT_APP_API_URL}/skills/teach/${selectedSkill._id}`, data, {
                headers: {
                    'x-auth-token': localStorage.getItem('token'),
                    'Content-Type': 'multipart/form-data',
                },
            });
            setSkills(prev => ({
                ...prev,
                teachSkills: prev.teachSkills.map(skill => skill._id === selectedSkill._id ? res.data.skill : skill),
            }));
            setShowTeachSkillModal(false);
            setSelectedSkill(null);
            setTeachPreview(null);
            setError('');
            setPhotoError('');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                setError('Session expired. Please log in again.');
            } else {
                setError(err.response?.data?.msg || 'Failed to update teach skill');
            }
        }
    };

    const handleLearnSkillEdit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            Object.keys(learnSkillForm).forEach(key => {
                if (key === 'preferredTimes') {
                    data.append(key, learnSkillForm[key].join(','));
                } else if (learnSkillForm[key] !== null && learnSkillForm[key] !== undefined) {
                    data.append(key, learnSkillForm[key]);
                }
            });
            const res = await axios.put(`${process.env.REACT_APP_API_URL}/skills/learn/${selectedSkill._id}`, data, {
                headers: {
                    'x-auth-token': localStorage.getItem('token'),
                    'Content-Type': 'multipart/form-data',
                },
            });
            setSkills(prev => ({
                ...prev,
                learnSkills: prev.learnSkills.map(skill => skill._id === selectedSkill._id ? res.data.skill : skill),
            }));
            setShowLearnSkillModal(false);
            setSelectedSkill(null);
            setLearnPreview(null);
            setError('');
            setPhotoError('');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                setError('Session expired. Please log in again.');
            } else {
                setError(err.response?.data?.msg || 'Failed to update learn skill');
            }
        }
    };

    const handlePhotoChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setPhotoError('File size should be less than 5MB');
                return;
            }
            if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
                setPhotoError('Only JPG, JPEG, or PNG files are allowed');
                return;
            }
            if (file.size === 0) {
                setPhotoError('File is empty');
                return;
            }
            if (type === 'teach') {
                setTeachSkillForm(prev => ({ ...prev, photo: file }));
                setTeachPreview(URL.createObjectURL(file));
            } else {
                setLearnSkillForm(prev => ({ ...prev, photo: file }));
                setLearnPreview(URL.createObjectURL(file));
            }
            setPhotoError('');
        }
    };

    // Cleanup preview URLs
    useEffect(() => {
        return () => {
            if (teachPreview) URL.revokeObjectURL(teachPreview);
            if (learnPreview) URL.revokeObjectURL(learnPreview);
        };
    }, [teachPreview, learnPreview]);

    return (
        <div className="relative">
            <>
                {/* Edit Teach Skill Modal */}
                {showTeachSkillModal && selectedSkill && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
                        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md transform transition-transform duration-300 scale-100">
                            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Edit Teach Skill</h3>
                            {photoError && (
                                <p className="text-red-500 mb-4 text-sm" role="alert">{photoError}</p>
                            )}
                            <form onSubmit={handleTeachSkillEdit}>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Skill Name</label>
                                    <input
                                        type="text"
                                        value={teachSkillForm.skillName}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, skillName: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Skill Name"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Category</label>
                                    <select
                                        value={teachSkillForm.category}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, category: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Category"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Music">Music</option>
                                        <option value="Design">Design</option>
                                        <option value="Programming">Programming</option>
                                        <option value="Cooking">Cooking</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Description</label>
                                    <textarea
                                        value={teachSkillForm.description}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, description: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Description"
                                        rows="4"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Available Times</label>
                                    <div className="space-y-2">
                                        {['Morning', 'Afternoon', 'Evening', 'Weekends'].map(time => (
                                            <label key={time} className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    value={time}
                                                    checked={teachSkillForm.availableTimes.includes(time)}
                                                    onChange={(e) => {
                                                        const { value, checked } = e.target;
                                                        setTeachSkillForm(prev => ({
                                                            ...prev,
                                                            availableTimes: checked
                                                                ? [...prev.availableTimes, value]
                                                                : prev.availableTimes.filter(t => t !== value),
                                                        }));
                                                    }}
                                                    className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                                                    aria-label={`Available time: ${time}`}
                                                />
                                                {time}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Method</label>
                                    <select
                                        value={teachSkillForm.method}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, method: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Method"
                                    >
                                        <option value="">Select Method</option>
                                        <option value="Online">Online</option>
                                        <option value="Physical">Physical</option>
                                        <option value="Both">Both</option>
                                    </select>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Days of Teaching</label>
                                    <input
                                        type="text"
                                        value={teachSkillForm.dOfTeaching}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, dOfTeaching: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Days of Teaching"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Session Duration</label>
                                    <input
                                        type="text"
                                        value={teachSkillForm.sessionDuration}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, sessionDuration: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Session Duration"
                                    />
                                </div>
                                <div className=" bourbon-5">
                                    <label className="block text-gray-700 font-medium mb-1">Is Free?</label>
                                    <select
                                        value={teachSkillForm.isFree}
                                        onChange={(e) => setTeachSkillForm({ ...teachSkillForm, isFree: e.target.value, cost: e.target.value === 'Free' ? '' : teachSkillForm.cost })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Is Free"
                                    >
                                        <option value="Free">Free</option>
                                        <option value="Paid">Paid</option>
                                    </select>
                                </div>
                                {teachSkillForm.isFree === 'Paid' && (
                                    <div className="mb-5">
                                        <label className="block text-gray-700 font-medium mb-1">Cost</label>
                                        <input
                                            type="number"
                                            value={teachSkillForm.cost}
                                            onChange={(e) => setTeachSkillForm({ ...teachSkillForm, cost: e.target.value })}
                                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                            required
                                            aria-required="true"
                                            aria-label="Cost"
                                        />
                                    </div>
                                )}
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Photo (Optional)</label>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/jpg,image/png"
                                        onChange={(e) => handlePhotoChange(e, 'teach')}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        aria-label="Upload Photo"
                                    />
                                    {(teachPreview || teachSkillForm.photo) && (
                                        <img
                                            src={teachPreview || `${process.env.REACT_APP_API_URL}${teachSkillForm.photo}`}
                                            alt="Teach Skill Photo Preview"
                                            className="w-64 h-40 object-cover rounded mt-2"
                                        />
                                    )}
                                </div>
                                <div className="flex justify-end space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowTeachSkillModal(false);
                                            setSelectedSkill(null);
                                            setTeachPreview(null);
                                        }}
                                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition duration-200"
                                        aria-label="Cancel"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
                                        aria-label="Save Teach Skill"
                                    >
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Edit Learn Skill Modal */}
                {showLearnSkillModal && selectedSkill && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
                        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md transform transition-transform duration-300 scale-100">
                            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Edit Learn Skill</h3>
                            {photoError && (
                                <p className="text-red-500 mb-4 text-sm" role="alert">{photoError}</p>
                            )}
                            <form onSubmit={handleLearnSkillEdit}>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Skill Name</label>
                                    <input
                                        type="text"
                                        value={learnSkillForm.skillName}
                                        onChange={(e) => setLearnSkillForm({ ...learnSkillForm, skillName: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Skill Name"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Category</label>
                                    <select
                                        value={learnSkillForm.category}
                                        onChange={(e) => setLearnSkillForm({ ...learnSkillForm, category: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Category"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Music">Music</option>
                                        <option value="Design">Design</option>
                                        <option value="Programming">Programming</option>
                                        <option value="Cooking">Cooking</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Learning Goal</label>
                                    <textarea
                                        value={learnSkillForm.learningGoal}
                                        onChange={(e) => setLearnSkillForm({ ...learnSkillForm, learningGoal: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Learning Goal"
                                        rows="4"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Preferred Times</label>
                                    <div className="space-y-2">
                                        {['Morning', 'Afternoon', 'Evening', 'Weekends'].map(time => (
                                            <label key={time} className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    value={time}
                                                    checked={learnSkillForm.preferredTimes.includes(time)}
                                                    onChange={(e) => {
                                                        const { value, checked } = e.target;
                                                        setLearnSkillForm(prev => ({
                                                            ...prev,
                                                            preferredTimes: checked
                                                                ? [...prev.preferredTimes, value]
                                                                : prev.preferredTimes.filter(t => t !== value),
                                                        }));
                                                    }}
                                                    className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                                                    aria-label={`Preferred time: ${time}`}
                                                />
                                                {time}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Method</label>
                                    <select
                                        value={learnSkillForm.method}
                                        onChange={(e) => setLearnSkillForm({ ...learnSkillForm, method: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Method"
                                    >
                                        <option value="">Select Method</option>
                                        <option value="Online">Online</option>
                                        <option value="Physical">Physical</option>
                                        <option value="Both">Both</option>
                                    </select>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Start Date</label>
                                    <input
                                        type="date"
                                        value={learnSkillForm.startDate}
                                        onChange={(e) => setLearnSkillForm({ ...learnSkillForm, startDate: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        required
                                        aria-required="true"
                                        aria-label="Start Date"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block text-gray-700 font-medium mb-1">Photo (Optional)</label>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/jpg,image/png"
                                        onChange={(e) => handlePhotoChange(e, 'learn')}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                        aria-label="Upload Photo"
                                    />
                                    {(learnPreview || learnSkillForm.photo) && (
                                        <img
                                            src={learnPreview || `${process.env.REACT_APP_API_URL}${learnSkillForm.photo}`}
                                            alt="Learn Skill Photo Preview"
                                            className="w-64 h-40 object-cover rounded mt-2"
                                        />
                                    )}
                                </div>
                                <div className="flex justify-end space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowLearnSkillModal(false);
                                            setSelectedSkill(null);
                                            setLearnPreview(null);
                                        }}
                                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition duration-200"
                                        aria-label="Cancel"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
                                        aria-label="Save Learn Skill"
                                    >
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </>
        </div>
    );
};

SkillsEdit.propTypes = {
    showTeachSkillModal: PropTypes.bool.isRequired,
    setShowTeachSkillModal: PropTypes.func.isRequired,
    showLearnSkillModal: PropTypes.bool.isRequired,
    setShowLearnSkillModal: PropTypes.func.isRequired,
    selectedSkill: PropTypes.object,
    setSelectedSkill: PropTypes.func.isRequired,
    teachSkillForm: PropTypes.shape({
        skillName: PropTypes.string,
        category: PropTypes.string,
        description: PropTypes.string,
        availableTimes: PropTypes.arrayOf(PropTypes.string),
        method: PropTypes.string,
        dOfTeaching: PropTypes.string,
        sessionDuration: PropTypes.string,
        isFree: PropTypes.string,
        cost: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        photo: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(File)]), // Updated for photo
    }).isRequired,
    setTeachSkillForm: PropTypes.func.isRequired,
    learnSkillForm: PropTypes.shape({
        skillName: PropTypes.string,
        category: PropTypes.string,
        learningGoal: PropTypes.string,
        preferredTimes: PropTypes.arrayOf(PropTypes.string),
        method: PropTypes.string,
        startDate: PropTypes.string,
        photo: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(File)]), // Updated for photo
    }).isRequired,
    setLearnSkillForm: PropTypes.func.isRequired,
    setSkills: PropTypes.func.isRequired,
    setError: PropTypes.func.isRequired,
    navigate: PropTypes.func.isRequired,
};

export default SkillsEdit;
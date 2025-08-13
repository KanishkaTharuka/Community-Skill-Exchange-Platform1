// client/src/components/AddLearnSkill.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddLearnSkill = () => {
    const [formData, setFormData] = useState({
        skillName: '',
        category: '',
        learningGoal: '',
        preferredTimes: [],
        method: '',
        startDate: '',
        photo: null,
    });
    const [preview, setPreview] = useState(null); // New state for image preview
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({
                ...prev,
                preferredTimes: checked
                    ? [...prev.preferredTimes, value]
                    : prev.preferredTimes.filter(time => time !== value),
            }));
        } else if (type === 'file') {
            const file = files[0];
            if (file && file.size > 5 * 1024 * 1024) {
                setError('File size should be less than 5MB');
                return;
            }
            if (file && !['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
                setError('Only JPG, JPEG, or PNG files are allowed');
                return;
            }
            if (file && file.size === 0) {
                setError('File is empty');
                return;
            }
            setFormData(prev => ({ ...prev, photo: file }));
            setPreview(file ? URL.createObjectURL(file) : null); // Set preview URL
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    // Cleanup preview URL to prevent memory leaks
    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.skillName || !formData.category || !formData.learningGoal || !formData.preferredTimes.length || !formData.method || !formData.startDate) {
            setError('All fields are required');
            return;
        }
        try {
            const data = new FormData();
            data.append('skillName', formData.skillName);
            data.append('category', formData.category);
            data.append('learningGoal', formData.learningGoal);
            data.append('preferredTimes', formData.preferredTimes.join(','));
            data.append('method', formData.method);
            data.append('startDate', formData.startDate);
            if (formData.photo) {
                data.append('photo', formData.photo);
            }
            await axios.post(`${process.env.REACT_APP_API_URL}/skills/learn`, data, {
                headers: {
                    'x-auth-token': localStorage.getItem('token'),
                    'Content-Type': 'multipart/form-data',
                },
            });
            navigate('/profile');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                setError('Session expired. Please log in again.');
            } else {
                setError(err.response?.data?.msg || 'Failed to submit skill');
            }
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
            <h2 className="text-2xl mb-6">Add Learn Skill</h2>
            {error && <p className="text-red-500 mb-4" role="alert">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block mb-1">Skill Name</label>
                    <input
                        type="text"
                        name="skillName"
                        value={formData.skillName}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    >
                        <option value="">Select Category</option>
                        <option value="Music">Music</option>
                        <option value="Design">Design</option>
                        <option value="Programming">Programming</option>
                        <option value="Cooking">Cooking</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Learning Goal</label>
                    <textarea
                        name="learningGoal"
                        value={formData.learningGoal}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    ></textarea>
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Preferred Times</label>
                    {['Morning', 'Afternoon', 'Evening', 'Weekends'].map(time => (
                        <label key={time} className="block">
                            <input
                                type="checkbox"
                                name="preferredTimes"
                                value={time}
                                checked={formData.preferredTimes.includes(time)}
                                onChange={handleChange}
                                className="mr-2"
                            />
                            {time}
                        </label>
                    ))}
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Method</label>
                    <select
                        name="method"
                        value={formData.method}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    >
                        <option value="">Select Method</option>
                        <option value="Online">Online</option>
                        <option value="Physical">Physical</option>
                        <option value="Both">Both</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Start Date</label>
                    <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Photo (Optional)</label>
                    <input
                        type="file"
                        name="photo"
                        accept="image/jpeg,image/jpg,image/png"
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {preview && (
                        <img
                            src={preview}
                            alt="Photo preview"
                            className="w-full h-48 object-cover rounded mb-2"
                        />
                    )}
                </div>
                <button
                    type="submit"
                    className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    aria-label="Submit Learn Skill"
                >
                    Submit Learn Skill
                </button>
            </form>
        </div>
    );
};

export default AddLearnSkill;
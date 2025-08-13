// client/src/components/AddTeachSkill.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddTeachSkill = () => {
    const [formData, setFormData] = useState({
        skillName: '',
        category: '',
        description: '',
        availableTimes: [],
        method: '',
        dOfTeaching: '',
        sessionDuration: '',
        isFree: 'Free',
        cost: '',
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
                availableTimes: checked
                    ? [...prev.availableTimes, value]
                    : prev.availableTimes.filter(time => time !== value),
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
        if (!formData.skillName || !formData.category || !formData.description || !formData.availableTimes.length || !formData.method || !formData.dOfTeaching || !formData.sessionDuration || !formData.isFree || (formData.isFree === 'Paid' && !formData.cost)) {
            setError('All required fields must be filled');
            return;
        }
        try {
            const data = new FormData();
            data.append('skillName', formData.skillName);
            data.append('category', formData.category);
            data.append('description', formData.description);
            data.append('availableTimes', formData.availableTimes.join(','));
            data.append('method', formData.method);
            data.append('dOfTeaching', formData.dOfTeaching);
            data.append('sessionDuration', formData.sessionDuration);
            data.append('isFree', formData.isFree);
            data.append('cost', formData.cost);
            if (formData.photo) {
                data.append('photo', formData.photo);
            }
            await axios.post(`${process.env.REACT_APP_API_URL}/skills/teach`, data, {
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
            <h2 className="text-2xl mb-6">Add Teach Skill</h2>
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
                    <label className="block mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    ></textarea>
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Available Times</label>
                    {['Morning', 'Afternoon', 'Evening', 'Weekends'].map(time => (
                        <label key={time} className="block">
                            <input
                                type="checkbox"
                                name="availableTimes"
                                value={time}
                                checked={formData.availableTimes.includes(time)}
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
                    <label className="block mb-1">Days of Teaching</label>
                    <input
                        type="text"
                        name="dOfTeaching"
                        value={formData.dOfTeaching}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Session Duration</label>
                    <input
                        type="text"
                        name="sessionDuration"
                        value={formData.sessionDuration}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1">Is Free?</label>
                    <select
                        name="isFree"
                        value={formData.isFree}
                        onChange={handleChange}
                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                        required
                        aria-required="true"
                    >
                        <option value="Free">Free</option>
                        <option value="Paid">Paid</option>
                    </select>
                </div>
                {formData.isFree === 'Paid' && (
                    <div className="mb-4">
                        <label className="block mb-1">Cost</label>
                        <input
                            type="number"
                            name="cost"
                            value={formData.cost}
                            onChange={handleChange}
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                            aria-required="true"
                        />
                    </div>
                )}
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
                    aria-label="Submit Teach Skill"
                >
                    Submit Teach Skill
                </button>
            </form>
        </div>
    );
};

export default AddTeachSkill;
// client/src/components/ProfileEdit.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';

const ProfileEdit = ({ showModal, setShowModal, profileForm, setProfileForm, setUser, setError, navigate }) => {
    const [preview, setPreview] = useState(null); // Preview for profile image
    const [photoError, setPhotoError] = useState(''); // Photo-specific error

    const handleProfileEdit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            Object.keys(profileForm).forEach(key => {
                if (profileForm[key] !== null && profileForm[key] !== undefined) {
                    data.append(key, profileForm[key]);
                }
            });
            const res = await axios.put(`${process.env.REACT_APP_API_URL}/user/profile`, data, {
                headers: {
                    'x-auth-token': localStorage.getItem('token'),
                    'Content-Type': 'multipart/form-data',
                },
            });
            setUser(res.data.user);
            setShowModal(false);
            setPreview(null);
            setError('');
            setPhotoError('');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                setError('Session expired. Please log in again.');
            } else {
                setError(err.response?.data?.msg || 'Failed to update profile');
            }
        }
    };

    const handlePhotoChange = (e) => {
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
            setProfileForm(prev => ({ ...prev, photo: file }));
            setPreview(URL.createObjectURL(file));
            setPhotoError('');
        }
    };

    // Cleanup preview URL
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    return (
        showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md my-10 max-h-[90vh] overflow-y-auto">

                    <h3 className="text-2xl font-semibold mb-6 text-gray-800">Edit Profile</h3>
                    {photoError && (
                        <p className="text-red-500 mb-4 text-sm" role="alert">{photoError}</p>
                    )}
                    <form onSubmit={handleProfileEdit}>
                        <div className="mb-5">
                            <label className="block text-gray-700 font-medium mb-1">Username</label>
                            <input
                                type="text"
                                value={profileForm.username}
                                onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                required
                                aria-required="true"
                                aria-label="Username"
                            />
                        </div>
                        <div className="mb-5">
                            <label className="block text-gray-700 font-medium mb-1">Email</label>
                            <input
                                type="email"
                                value={profileForm.email}
                                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                required
                                aria-required="true"
                                aria-label="Email"
                            />
                        </div>
                        <div className="mb-5">
                            <label className="block text-gray-700 font-medium mb-1">Bio</label>
                            <textarea
                                value={profileForm.bio}
                                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                rows="4"
                                aria-label="Bio"
                            />
                        </div>
                        <div className="mb-5">
                            <label className="block text-gray-700 font-medium mb-1">Location</label>
                            <input
                                type="text"
                                value={profileForm.location}
                                onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                aria-label="Location"
                            />
                        </div>
                        <div className="mb-5">
                            <label className="block text-gray-700 font-medium mb-1">Phone</label>
                            <input
                                type="text"
                                value={profileForm.phone}
                                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                aria-label="Phone"
                            />
                        </div>
                        <div className="mb-5">
                            <label className="block text-gray-700 font-medium mb-1">Profile Image (Optional)</label>
                            <input
                                type="file"
                                accept="image/jpeg,image/jpg,image/png"
                                onChange={handlePhotoChange}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                aria-label="Upload Profile Image"
                            />
                            {(preview || profileForm.photo) && (
                                <img
                                    src={preview || `${process.env.REACT_APP_API_URL}${profileForm.photo}`}
                                    alt="Profile Image Preview"
                                    className="w-64 h-40 object-cover rounded mt-2"
                                />
                            )}
                        </div>
                        <div className="flex justify-end space-x-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowModal(false);
                                    setPreview(null);
                                }}
                                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition duration-200"
                                aria-label="Cancel"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
                                aria-label="Save Profile"
                            >
                                Save
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )
    );
};

ProfileEdit.propTypes = {
    showModal: PropTypes.bool.isRequired,
    setShowModal: PropTypes.func.isRequired,
    profileForm: PropTypes.shape({
        username: PropTypes.string,
        email: PropTypes.string,
        bio: PropTypes.string,
        location: PropTypes.string,
        phone: PropTypes.string,
        photo: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(File)]), // Added for photo
    }).isRequired,
    setProfileForm: PropTypes.func.isRequired,
    setUser: PropTypes.func.isRequired,
    setError: PropTypes.func.isRequired,
    navigate: PropTypes.func.isRequired,
};

export default ProfileEdit;
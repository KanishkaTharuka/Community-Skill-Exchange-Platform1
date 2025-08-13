import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit } from 'react-icons/fa';
import ProfileEdit from '../components/ProfileEdit';

// Admin Sidebar Component
const AdminSidebar = () => {
    return (
        <div className="w-16 bg-gradient-to-b from-blue-600 to-purple-600 h-screen fixed top-0 left-0 flex flex-col items-center py-6 transition-all duration-300 hover:w-64 group">
            <div className="flex flex-col items-center gap-6 text-white">
                <FaUserCircle className="text-3xl" />
                <p className="text-sm font-semibold hidden group-hover:block">Admin Dashboard</p>
            </div>
            <nav className="mt-10 flex flex-col gap-4">
                <a
                    href="/admin/dashboard"
                    className="text-white hover:bg-blue-700 p-2 rounded-full transition-colors"
                >
                    <FaUserCircle className="text-2xl" />
                    <span className="hidden group-hover:inline ml-2 text-sm">Dashboard</span>
                </a>
                <a
                    href="/admin/users"
                    className="text-white hover:bg-blue-700 p-2 rounded-full transition-colors"
                >
                    <FaUserCircle className="text-2xl" />
                    <span className="hidden group-hover:inline ml-2 text-sm">Users</span>
                </a>
                <a
                    href="/admin/skills"
                    className="text-white hover:bg-blue-700 p-2 rounded-full transition-colors"
                >
                    <FaUserCircle className="text-2xl" />
                    <span className="hidden group-hover:inline ml-2 text-sm">Skills</span>
                </a>
            </nav>
        </div>
    );
};

const AdminProfile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [profileForm, setProfileForm] = useState({
        username: '',
        email: '',
        location: '',
        phone: '',
        bio: '',
        photo: null,
    });

    useEffect(() => {
        const fetchAdminProfile = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/user/profile`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setUser(res.data);
                setProfileForm({
                    username: res.data.username || '',
                    email: res.data.email || '',
                    location: res.data.location || '',
                    phone: res.data.phone || '',
                    bio: res.data.bio || '',
                    photo: res.data.photo || null,
                });
                setError('');
            } catch (err) {
                console.log(err);
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    setError('Session expired. Please log in again.');
                } else {
                    setError(err.response?.data?.msg || 'Failed to load admin profile');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchAdminProfile();
    }, [navigate]);

    if (loading || !user) return <div className="text-center mt-10 text-gray-600">Loading...</div>;

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />
            <div className="flex-1 ml-16 p-6">
                <div className="max-w-4xl mx-auto mt-10 bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Admin Profile</h2>
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center">
                            {error}
                        </div>
                    )}

                    <div className="flex flex-col items-center gap-6">
                        <div className="relative">
                            {user.photo ? (
                                <img
                                    src={`${process.env.REACT_APP_API_URL}${user.photo}`}
                                    alt="Admin Profile"
                                    className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
                                    onError={(e) => (e.target.src = '/placeholder.jpg')}
                                />
                            ) : (
                                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <button
                                onClick={() => setShowModal(true)}
                                className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
                            >
                                <FaEdit />
                            </button>
                        </div>

                        <div className="text-center space-y-4">
                            <h3 className="text-2xl font-semibold text-gray-800">{user.username}</h3>
                            <div className="flex items-center justify-center gap-2 text-gray-600">
                                <FaEnvelope />
                                <p>{user.email}</p>
                            </div>
                            <div className="flex items-center justify-center gap-2 text-gray-600">
                                <FaPhone />
                                <p>{user.phone}</p>
                            </div>
                            <div className="flex items-center justify-center gap-2 text-gray-600">
                                <FaMapMarkerAlt />
                                <p>{user.location}</p>
                            </div>
                            {user.bio && (
                                <p className="text-gray-600 italic">{user.bio}</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <ProfileEdit
                showModal={showModal}
                setShowModal={setShowModal}
                profileForm={profileForm}
                setProfileForm={setProfileForm}
                setUser={setUser}
                setError={setError}
                navigate={navigate}
            />
        </div>
    );
};

export default AdminProfile;
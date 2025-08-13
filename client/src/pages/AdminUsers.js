import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [showUserTable, setShowUserTable] = useState(true);
    const [error, setError] = useState('');

    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/admin/users`, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            setUsers(res.data);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to load users');
            console.error(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await axios.delete(`${process.env.REACT_APP_API_URL}/admin/user/${userId}`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setUsers(users.filter(user => user._id !== userId));
                setError('');
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to delete user');
                console.error(err);
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
            <h2 className="text-2xl mb-6">Users Management</h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <div className="flex justify-center space-x-4 mb-6">
                <button
                    onClick={() => setShowUserTable(true)}
                    className={`px-4 py-2 rounded ${showUserTable ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                    Users
                </button>
                <button
                    onClick={() => setShowUserTable(false)}
                    className={`px-4 py-2 rounded ${!showUserTable ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                    Admin Users
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 border">Username</th>
                            <th className="px-4 py-2 border">Email</th>
                            <th className="px-4 py-2 border">Role</th>
                            <th className="px-4 py-2 border">Bio</th>
                            <th className="px-4 py-2 border">Location</th>
                            <th className="px-4 py-2 border">Phone</th>
                            {showUserTable && <th className="px-4 py-2 border">Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? (
                            users.filter(user => user.role === (showUserTable ? 'user' : 'admin')).map(user => (
                                <tr key={user._id}>
                                    <td className="px-4 py-2 border">{user.username}</td>
                                    <td className="px-4 py-2 border">{user.email}</td>
                                    <td className="px-4 py-2 border">{user.role}</td>
                                    <td className="px-4 py-2 border">{user.bio || 'N/A'}</td>
                                    <td className="px-4 py-2 border">{user.location || 'N/A'}</td>
                                    <td className="px-4 py-2 border">{user.phone || 'N/A'}</td>
                                    {showUserTable && (
                                        <td className="px-4 py-2 border">
                                            <button
                                                onClick={() => handleDeleteUser(user._id)}
                                                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={showUserTable ? "7" : "6"} className="px-4 py-2 text-center">
                                    No {showUserTable ? 'users' : 'admin users'} found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUsers;
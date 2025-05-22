import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/admin/dashboard`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setMessage(res.data.msg);
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to load dashboard');
                console.error(err);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <p>{message}</p>
        </div>
    );
};

export default AdminDashboard;
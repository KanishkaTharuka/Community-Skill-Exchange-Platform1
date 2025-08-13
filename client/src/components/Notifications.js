import { useState, useEffect } from 'react';
import axios from 'axios';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchNotifications = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/notifications`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setNotifications(res.data);
                setError('');
            } catch (err) {
                const errorMsg = err.response?.data?.msg || 'Failed to load notifications';
                setError(errorMsg);
                console.error('Fetch notifications failed:', errorMsg, err);
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, []);

    const markAsRead = async (notificationId) => {
        try {
            await axios.put(
                `${process.env.REACT_APP_API_URL}/notifications/mark-read/${notificationId}`,
                {},
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );
            setNotifications((prev) =>
                prev.map((notification) =>
                    notification._id === notificationId ? { ...notification, read: true } : notification
                )
            );
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Failed to mark notification as read';
            setError(errorMsg);
            console.error('Mark notification as read failed:', errorMsg, err);
        }
    };

    if (loading) {
        return <p className="text-gray-600 text-center">Loading notifications...</p>;
    }

    return (
        <div className="mt-8 p-4 bg-white rounded shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-2">Notifications</h3>
            {error && <p className="text-red-600 text-sm mb-4 text-center">{error}</p>}
            {notifications.length > 0 ? (
                <div className="space-y-4">
                    {notifications.map((notification) => (
                        <div
                            key={notification._id}
                            className={`p-4 rounded-lg flex justify-between items-center ${
                                notification.read ? 'bg-gray-100' : 'bg-blue-50 border-l-4 border-blue-500'
                            }`}
                        >
                            <div>
                                <p className="text-gray-800">{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(notification.createdAt).toLocaleString()}
                                </p>
                            </div>
                            {!notification.read && (
                                <button
                                    onClick={() => markAsRead(notification._id)}
                                    className="text-blue-600 hover:text-blue-800 text-sm"
                                >
                                    Mark as Read
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 italic">No notifications yet.</p>
            )}
        </div>
    );
};

export default Notifications;
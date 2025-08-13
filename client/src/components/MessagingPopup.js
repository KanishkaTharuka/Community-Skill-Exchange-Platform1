import { useState } from 'react';
import axios from 'axios';

const MessagingPopup = ({ isOpen, onClose, receiverId, receiverUsername }) => {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSendMessage = async () => {
        if (!message.trim()) {
            setError('Message cannot be empty');
            return;
        }

        try {
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/messages/send`,
                { receiverId, message },
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );

            setSuccess(res.data.msg);
            setError('');
            setMessage('');
            setTimeout(() => {
                setSuccess('');
                onClose();
            }, 1500);
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Failed to send message';
            setError(errorMsg);
            setSuccess('');
            console.error('Send message failed:', errorMsg, err);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">
                        Message {receiverUsername}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                    >
                        &times;
                    </button>
                </div>

                {error && (
                    <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
                )}
                {success && (
                    <p className="text-green-600 text-sm mb-4 text-center">{success}</p>
                )}

                <textarea
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows="4"
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <div className="mt-4 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSendMessage}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MessagingPopup;
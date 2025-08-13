import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const MessagesDisplay = () => {
    const [messagesByReceiver, setMessagesByReceiver] = useState({});
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeReceiverId, setActiveReceiverId] = useState(null); // Track active receiver for toggling message box
    const messagesEndRef = useRef(null);
    const senderId = localStorage.getItem('userId');

    if (!senderId) {
        setError('Sender ID is missing. Please log in again.');
        return (
            <div className="mt-8 p-4 bg-white rounded shadow">
                <p className="text-red-600 text-center">{error}</p>
            </div>
        );
    }

    useEffect(() => {
        const fetchAllMessages = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/messages/received`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                const messages = res.data;

                // Group messages by receiver ID
                const groupedMessages = messages.reduce((acc, message) => {
                    const receiver = message.sender._id === senderId ? message.receiver : message.sender;
                    if (!acc[receiver._id]) {
                        acc[receiver._id] = { name: receiver.username, photo: receiver.photo, messages: [] };
                    }
                    acc[receiver._id].messages.push(message);
                    return acc;
                }, {});

                setMessagesByReceiver(groupedMessages);
                setError('');
            } catch (err) {
                const errorMsg = err.response?.data?.msg || 'Failed to load messages';
                setError(errorMsg);
                console.error('Fetch messages failed:', errorMsg, err);
            } finally {
                setLoading(false);
            }
        };

        fetchAllMessages();
    }, [senderId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messagesByReceiver, activeReceiverId]);

    const handleSendMessage = async (e, receiverId) => {
        e.preventDefault();
        const newMessageInput = document.getElementById(`newMessage-${receiverId}`);
        const message = newMessageInput.value.trim();

        if (!message || !receiverId || !senderId) {
            setError('Message cannot be empty or invalid user');
            return;
        }

        try {
            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/messages/send`,
                { receiverId, message },
                { headers: { 'x-auth-token': localStorage.getItem('token') } }
            );

            // Create new message object with a temporary ID
            const newMessage = {
                _id: Date.now().toString(),
                sender: { _id: senderId },
                receiver: { _id: receiverId },
                message,
                timestamp: new Date(),
            };

            // Update state without duplicates
            setMessagesByReceiver((prev) => {
                const updatedMessages = { ...prev };
                if (!updatedMessages[receiverId]) {
                    updatedMessages[receiverId] = { messages: [] };
                }
                const messageExists = updatedMessages[receiverId].messages.some(
                    (msg) => msg.message === newMessage.message && msg.timestamp === newMessage.timestamp
                );
                if (!messageExists) {
                    updatedMessages[receiverId].messages.push(newMessage);
                }
                return updatedMessages;
            });

            newMessageInput.value = '';
            setError('');
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Failed to send message';
            setError(errorMsg);
            console.error('Send message failed:', errorMsg, err);
        }
    };

    const isSender = (messageSenderId) => messageSenderId === senderId;

    const toggleMessageBox = (receiverId) => {
        setActiveReceiverId(activeReceiverId === receiverId ? null : receiverId); // Toggle active receiver
    };

    if (loading) {
        return <p className="text-gray-600 text-center">Loading messages...</p>;
    }

    return (
        <div className="mt-8 p-4 bg-white rounded shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-2">Messages</h3>
            {error && <p className="text-red-600 text-sm mb-4 text-center">{error}</p>}
            <div className="space-y-6">
                {Object.keys(messagesByReceiver).length > 0 ? (
                    <>
                        {/* Display receiver profile photos */}
                        <div className="flex flex-wrap gap-4 mb-4">
                            {Object.keys(messagesByReceiver).map((receiverId) => (
                                <div
                                    key={receiverId}
                                    className="cursor-pointer flex flex-col items-center"
                                    onClick={() => toggleMessageBox(receiverId)}
                                >
                                    {messagesByReceiver[receiverId].photo ? (
                                        <img
                                            src={`${process.env.REACT_APP_API_URL}${messagesByReceiver[receiverId].photo}`}
                                            alt={`${messagesByReceiver[receiverId].name}'s profile`}
                                            className="w-12 h-12 rounded-full object-cover border-2 border-gray-300"
                                            onError={(e) => (e.target.src = '/placeholder.jpg')}
                                        />
                                    ) : (
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                                            {messagesByReceiver[receiverId].name.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <p className="text-sm text-gray-600 mt-1">{messagesByReceiver[receiverId].name}</p>
                                </div>
                            ))}
                        </div>

                        {/* Display message box for active receiver */}
                        {activeReceiverId && messagesByReceiver[activeReceiverId] && (
                            <div className="bg-gray-50 p-4 rounded-lg shadow">
                                <h4 className="text-lg font-medium text-gray-700 mb-2">
                                    Conversation with {messagesByReceiver[activeReceiverId].name}
                                </h4>
                                <div className="h-80 overflow-y-auto mb-4 p-2 bg-gray-100 rounded-lg">
                                    {messagesByReceiver[activeReceiverId].messages.map((message) => (
                                        <div
                                            key={message._id}
                                            className={`mb-2 ${isSender(message.sender._id) ? 'text-right' : 'text-left'}`}
                                        >
                                            <div
                                                className={`inline-block p-2 rounded-lg max-w-xs ${
                                                    isSender(message.sender._id)
                                                        ? 'bg-blue-500 text-white'
                                                        : 'bg-gray-300 text-gray-800'
                                                }`}
                                            >
                                                {message.message}
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {new Date(message.timestamp).toLocaleTimeString()}
                                            </p>
                                        </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                                <form onSubmit={(e) => handleSendMessage(e, activeReceiverId)} className="flex gap-2">
                                    <input
                                        id={`newMessage-${activeReceiverId}`}
                                        type="text"
                                        placeholder="Type a message..."
                                        className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Send
                                    </button>
                                </form>
                            </div>
                        )}
                    </>
                ) : (
                    <p className="text-gray-500 italic">No messages yet. Start a conversation!</p>
                )}
            </div>
        </div>
    );
};

export default MessagesDisplay;
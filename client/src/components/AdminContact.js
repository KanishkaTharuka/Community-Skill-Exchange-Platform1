import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaReply, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const AdminMessages = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [replyModal, setReplyModal] = useState({ isOpen: false, message: null });
  const [replyContent, setReplyContent] = useState('');
  const [replying, setReplying] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/contact/admin/contacts`, {
          headers: { 'x-auth-token': localStorage.getItem('token') },
        });
        setMessages(res.data);
        setError('');
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
          setError('Session expired. Please log in again.');
        } else {
          setError(err.response?.data?.msg || 'Failed to load messages');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [navigate]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_URL}/contact/admin/contact/${id}`, {
          headers: { 'x-auth-token': localStorage.getItem('token') },
        });
        setMessages(messages.filter(msg => msg._id !== id));
        setError('');
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to delete message');
      }
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyContent.trim()) {
      setError('Reply content cannot be empty');
      return;
    }

    setReplying(true);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/contact/admin/contact/${replyModal.message._id}/reply`,
        { content: replyContent },
        { headers: { 'x-auth-token': localStorage.getItem('token') } }
      );

      // Update the message in the list with the reply
      setMessages(messages.map(msg => 
        msg._id === replyModal.message._id 
          ? { ...msg, reply: response.data.reply, status: 'responded' }
          : msg
      ));

      // Close modal and reset
      setReplyModal({ isOpen: false, message: null });
      setReplyContent('');
      setError('');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to send reply');
    } finally {
      setReplying(false);
    }
  };

  if (loading) return <div className="text-center mt-10 text-gray-600">Loading...</div>;
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Messages</h2>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">
              <FaTimes className="h-4 w-4" />
            </button>
          </div>
        )}
        {messages.length === 0 ? (
          <div className="text-center py-8 bg-white rounded-lg shadow">
            <p className="text-gray-600">No messages yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <motion.div 
                key={msg._id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">{msg.subject}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        msg.status === 'responded' 
                          ? 'bg-green-100 text-green-800'
                          : msg.status === 'read'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {msg.status.charAt(0).toUpperCase() + msg.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600">From: {msg.name} ({msg.email})</p>
                    <p className="text-gray-500 text-sm">Date: {new Date(msg.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</p>
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-gray-700">{msg.message}</p>
                    </div>
                    
                    {msg.reply && (
                      <div className="mt-4 pl-4 border-l-2 border-green-500">
                        <div className="bg-green-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-600 mb-1">Reply sent on {new Date(msg.reply.repliedAt).toLocaleDateString()}</p>
                          <p className="text-gray-700">{msg.reply.content}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => setReplyModal({ isOpen: true, message: msg })}
                      className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-full transition-colors"
                      disabled={msg.status === 'responded'}
                      title={msg.status === 'responded' ? 'Already replied' : 'Reply to message'}
                    >
                      <FaReply />
                    </button>
                    <button
                      onClick={() => handleDelete(msg._id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                      title="Delete message"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Reply Modal */}
      <AnimatePresence>
        {replyModal.isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-lg shadow-xl max-w-xl w-full"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">Reply to Message</h3>
                  <button
                    onClick={() => setReplyModal({ isOpen: false, message: null })}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FaTimes />
                  </button>
                </div>

                <div className="mb-4">
                  <p className="text-gray-600">Replying to: {replyModal.message.name}</p>
                  <p className="text-gray-500">Subject: {replyModal.message.subject}</p>
                </div>

                <form onSubmit={handleReply}>
                  <div className="mb-4">
                    <label htmlFor="reply" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Reply
                    </label>
                    <textarea
                      id="reply"
                      rows="4"
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Type your reply here..."
                      required
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setReplyModal({ isOpen: false, message: null })}
                      className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      disabled={replying}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors flex items-center"
                      disabled={replying}
                    >
                      {replying ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Reply <FaReply className="ml-2" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminMessages;
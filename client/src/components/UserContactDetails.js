import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiMail, FiClock, FiCheckCircle, FiMessageSquare } from 'react-icons/fi';

const UserContactDetails = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchUserContacts = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(
                    `${process.env.REACT_APP_API_URL}/contact/user/contacts`,
                    {
                        headers: { 'x-auth-token': token }
                    }
                );
                setContacts(response.data);
                setLoading(false);
            } catch (err) {
                console.log(err);
                setError('Failed to fetch contact history');
                setLoading(false);
            }
        };

        fetchUserContacts();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center min-h-[200px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
    );

    if (error) return (
        <div className="text-red-500 text-center py-4">{error}</div>
    );

    return (        
    <div>
    <motion.div 
            className="bg-white rounded-lg shadow-md p-6"
            initial={{ opacity: 0.5 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
        >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Contact History</h2>
            
            {contacts.length === 0 ? (
                <div className="text-gray-500 text-center py-8">
                    No contact history found
                </div>
            ) : (
                <div className="space-y-4">
                    {contacts.map((contact) => (
                        <motion.div
                            key={contact._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <h3 className="text-lg font-medium text-gray-800">
                                    {contact.subject}
                                </h3>
                                <span className={`px-3 py-1 rounded-full text-sm ${
                                    contact.status === 'responded' 
                                        ? 'bg-green-100 text-green-800'
                                        : contact.status === 'read'
                                        ? 'bg-blue-100 text-blue-800'
                                        : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                    {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                                </span>
                            </div>
                            
                            <div className="text-gray-600 mb-3">
                                <div className="flex items-center gap-2 mb-2">
                                    <FiMessageSquare className="text-gray-400" />
                                    <p>{contact.message}</p>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <FiClock />
                                    <span>
                                        {new Date(contact.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                            </div>

                            {contact.reply && (
                                <div className="mt-4 bg-blue-50 rounded-lg p-4">
                                    <div className="flex items-start gap-3">
                                        <FiCheckCircle className="text-blue-500 mt-1" />
                                        <div>
                                            <h4 className="text-sm font-medium text-blue-800 mb-1">Admin Response</h4>
                                            <p className="text-gray-700">{contact.reply.content}</p>
                                            <span className="text-sm text-gray-500 block mt-2">
                                                Replied on {new Date(contact.reply.repliedAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}
            </motion.div>
        </div>
    );
};

export default UserContactDetails;

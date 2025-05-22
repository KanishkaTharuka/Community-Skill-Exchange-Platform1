// ProfileNavBar.js
import React from 'react';
import {FaBell, FaBook, FaEnvelope, FaUserEdit, FaHistory } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProfileNavBar = ({ openProfileModal }) => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <nav className="from-indigo-700 to-purple-700 p-2 shadow-md sticky top-0 z-50 border-b bg-white rounded-lg shadow-lg mx-4">
            <ul className="flex justify-evenly max-w-4xl mx-auto text-white font-medium">
                <li className="group">
                    <button 
                        onClick={() => scrollToSection('notifications')}
                        className="flex flex-col items-center px-4 py-2 rounded-lg transition-all duration-200 group-hover:bg-white/10 w-full"
                    >
                        <FaBell className="text-l mb-1 text-gray-900" />
                        <span className="text-sm text-gray-900">Notifications</span>
                    </button>
                </li>
                <li className="group">
                    <button 
                        onClick={() => scrollToSection('skills')}
                        className="flex flex-col items-center px-4 py-2 rounded-lg transition-all duration-200 group-hover:bg-white/10 w-full"
                    >
                        <FaBook className="text-l mb-1 text-gray-900" />
                        <span className="text-sm text-gray-900">My Skills</span>
                    </button>
                </li>
                <li className="group">
                    <button 
                        onClick={() => scrollToSection('messages')}
                        className="flex flex-col items-center px-4 py-2 rounded-lg transition-all duration-200 group-hover:bg-white/10 w-full"
                    >
                        <FaEnvelope className="text-l mb-1 text-gray-900" />
                        <span className="text-sm text-gray-900">Messages</span>
                    </button>
                </li>
                <li className="group">
                    <button 
                        onClick={() => openProfileModal(true)}
                        className="flex flex-col items-center px-4 py-2 rounded-lg transition-all duration-200 group-hover:bg-white/10 w-full"
                    >
                        <FaUserEdit className="text-l mb-1 text-gray-900" />
                        <span className="text-sm text-gray-900">Edit Profile</span>
                    </button>
                </li>
                <li className="group">
                    <button 
                        onClick={() => scrollToSection('contact-us-history')}
                        className="flex flex-col items-center px-4 py-2 rounded-lg transition-all duration-200 group-hover:bg-white/10 w-full"
                    >
                        <FaHistory className="text-l mb-1 text-gray-900" />
                        <span className="text-sm text-gray-900">Contact US History</span>
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default ProfileNavBar;
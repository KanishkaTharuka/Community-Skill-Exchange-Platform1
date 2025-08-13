// client/src/components/ProfileDisplay.js
import PropTypes from 'prop-types';

const ProfileDisplay = ({ user, openProfileModal }) => {
    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Profile</h2>
            {user.photo && (
                <img
                    src={`${process.env.REACT_APP_API_URL}${user.photo}`}
                    alt="Profile Image"
                    className="w-32 h-32 rounded-full object-cover mb-4 mx-auto"
                />
            )}
            <p className="text-gray-700 mb-2"><span className="font-medium">Username:</span> {user.username}</p>
            <p className="text-gray-700 mb-2"><span className="font-medium">Email:</span> {user.email}</p>
            <p className="text-gray-700 mb-2"><span className="font-medium">Bio:</span> {user.bio || 'Not set'}</p>
            <p className="text-gray-700 mb-2"><span className="font-medium">Location:</span> {user.location || 'Not set'}</p>
            <p className="text-gray-700 mb-4"><span className="font-medium">Phone:</span> {user.phone || 'Not set'}</p>
            <button
                onClick={() => openProfileModal(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
            >
                Edit Profile
            </button>
        </div>
    );
};

ProfileDisplay.propTypes = {
    user: PropTypes.shape({
        username: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        bio: PropTypes.string,
        location: PropTypes.string,
        phone: PropTypes.string,
        photo: PropTypes.string, // Added for photo
    }).isRequired,
    setShowModal: PropTypes.func.isRequired,
};

export default ProfileDisplay;
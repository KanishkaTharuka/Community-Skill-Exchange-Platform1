// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Link, useNavigate } from 'react-router-dom';

// const Profile = () => {
//     const navigate = useNavigate();
//     const [user, setUser] = useState(null);
//     const [skills, setSkills] = useState({ teachSkills: [], learnSkills: [] });
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [showProfileModal, setShowProfileModal] = useState(false);
//     const [showTeachSkillModal, setShowTeachSkillModal] = useState(false);
//     const [showLearnSkillModal, setShowLearnSkillModal] = useState(false);
//     const [selectedSkill, setSelectedSkill] = useState(null);
//     const [profileForm, setProfileForm] = useState({
//         username: '',
//         email: '',
//         bio: '',
//         location: '',
//         phone: '',
//     });
//     const [teachSkillForm, setTeachSkillForm] = useState({
//         skillName: '',
//         category: '',
//         description: '',
//         availableTimes: [],
//         method: '',
//         dOfTeaching: '',
//         sessionDuration: '',
//         isFree: 'Free',
//         cost: '',
//     });
//     const [learnSkillForm, setLearnSkillForm] = useState({
//         skillName: '',
//         category: '',
//         learningGoal: '',
//         preferredTimes: [],
//         method: '',
//         startDate: '',
//     });

//     useEffect(() => {
//         const fetchProfile = async () => {
//             setLoading(true);
//             try {
//                 const res = await axios.get(`${process.env.REACT_APP_API_URL}/user/profile`, {
//                     headers: { 'x-auth-token': localStorage.getItem('token') },
//                 });
//                 setUser(res.data);
//                 setProfileForm({
//                     username: res.data.username || '',
//                     email: res.data.email || '',
//                     bio: res.data.bio || '',
//                     location: res.data.location || '',
//                     phone: res.data.phone || '',
//                 });
//             } catch (err) {
//                 if (err.response?.status === 401) {
//                     localStorage.removeItem('token');
//                     navigate('/login');
//                     setError('Session expired. Please log in again.');
//                 } else {
//                     setError(err.response?.data?.msg || 'Failed to load profile');
//                 }
//             } finally {
//                 setLoading(false);
//             }
//         };

//         const fetchSkills = async () => {
//             setLoading(true);
//             try {
//                 const res = await axios.get(`${process.env.REACT_APP_API_URL}/skills/user`, {
//                     headers: { 'x-auth-token': localStorage.getItem('token') },
//                 });
//                 setSkills(res.data);
//             } catch (err) {
//                 if (err.response?.status === 401) {
//                     localStorage.removeItem('token');
//                     navigate('/login');
//                     setError('Session expired. Please log in again.');
//                 } else {
//                     setError(err.response?.data?.msg || 'Failed to load skills');
//                 }
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchProfile();
//         fetchSkills();
//     }, [navigate]);

//     const handleProfileEdit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.put(`${process.env.REACT_APP_API_URL}/user/profile`, profileForm, {
//                 headers: { 'x-auth-token': localStorage.getItem('token') },
//             });
//             setUser(res.data.user);
//             setShowProfileModal(false);
//             setError('');
//         } catch (err) {
//             if (err.response?.status === 401) {
//                 localStorage.removeItem('token');
//                 navigate('/login');
//                 setError('Session expired. Please log in again.');
//             } else {
//                 setError(err.response?.data?.msg || 'Failed to update profile');
//             }
//         }
//     };

//     const handleTeachSkillEdit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.put(`${process.env.REACT_APP_API_URL}/skills/teach/${selectedSkill._id}`, teachSkillForm, {
//                 headers: { 'x-auth-token': localStorage.getItem('token') },
//             });
//             setSkills(prev => ({
//                 ...prev,
//                 teachSkills: prev.teachSkills.map(skill => skill._id === selectedSkill._id ? res.data.skill : skill),
//             }));
//             setShowTeachSkillModal(false);
//             setSelectedSkill(null);
//             setError('');
//         } catch (err) {
//             if (err.response?.status === 401) {
//                 localStorage.removeItem('token');
//                 navigate('/login');
//                 setError('Session expired. Please log in again.');
//             } else {
//                 setError(err.response?.data?.msg || 'Failed to update teach skill');
//             }
//         }
//     };

//     const handleLearnSkillEdit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.put(`${process.env.REACT_APP_API_URL}/skills/learn/${selectedSkill._id}`, learnSkillForm, {
//                 headers: { 'x-auth-token': localStorage.getItem('token') },
//             });
//             setSkills(prev => ({
//                 ...prev,
//                 learnSkills: prev.learnSkills.map(skill => skill._id === selectedSkill._id ? res.data.skill : skill),
//             }));
//             setShowLearnSkillModal(false);
//             setSelectedSkill(null);
//             setError('');
//         } catch (err) {
//             if (err.response?.status === 401) {
//                 localStorage.removeItem('token');
//                 navigate('/login');
//                 setError('Session expired. Please log in again.');
//             } else {
//                 setError(err.response?.data?.msg || 'Failed to update learn skill');
//             }
//         }
//     };

//     const openProfileModal = () => {
//         setShowProfileModal(true);
//     };

//     const openTeachSkillModal = (skill) => {
//         setSelectedSkill(skill);
//         setTeachSkillForm({
//             skillName: skill.skillName,
//             category: skill.category,
//             description: skill.description,
//             availableTimes: skill.availableTimes,
//             method: skill.method,
//             dOfTeaching: skill.dOfTeaching,
//             sessionDuration: skill.sessionDuration,
//             isFree: skill.isFree,
//             cost: skill.cost || '',
//         });
//         setShowTeachSkillModal(true);
//     };

//     const openLearnSkillModal = (skill) => {
//         setSelectedSkill(skill);
//         setLearnSkillForm({
//             skillName: skill.skillName,
//             category: skill.category,
//             learningGoal: skill.learningGoal,
//             preferredTimes: skill.preferredTimes,
//             method: skill.method,
//             startDate: skill.startDate.split('T')[0], // Format for input type="date"
//         });
//         setShowLearnSkillModal(true);
//     };

//     if (loading || !user) return <div className="text-center mt-10">Loading...</div>;

//     return (
//         <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
//             <h2 className="text-2xl mb-6">Profile</h2>
//             {error && (
//                 <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
//                     {error}
//                 </div>
//             )}
//             <div className="mb-6">
//                 <p><strong>Username:</strong> {user.username}</p>
//                 <p><strong>Email:</strong> {user.email}</p>
//                 <p><strong>Bio:</strong> {user.bio || 'N/A'}</p>
//                 <p><strong>Location:</strong> {user.location || 'N/A'}</p>
//                 <p><strong>Phone:</strong> {user.phone || 'N/A'}</p>
//                 <button
//                     onClick={openProfileModal}
//                     className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
//                 >
//                     Edit Profile
//                 </button>
//             </div>
//             <div className="flex space-x-4 mb-6">
//                 <Link to="/add-teach-skill" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
//                     Add Teach Skill
//                 </Link>
//                 <Link to="/add-learn-skill" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
//                     Add Learn Skill
//                 </Link>
//             </div>
//             <div>
//                 <h3 className="text-xl mb-4">Your Skills</h3>
//                 <h4 className="text-lg mb-2">Teach Skills</h4>
//                 {skills.teachSkills.length > 0 ? (
//                     skills.teachSkills.map(skill => (
//                         <div key={skill._id} className="p-4 bg-gray-100 rounded mb-4">
//                             <h5 className="font-bold">{skill.skillName}</h5>
//                             <p>Category: {skill.category}</p>
//                             <p>Status: {skill.status}</p>
//                             <p>Description: {skill.description}</p>
//                             <p>Available Times: {skill.availableTimes.join(', ')}</p>
//                             <p>Method: {skill.method}</p>
//                             <p>Days of Teaching: {skill.dOfTeaching}</p>
//                             <p>Session Duration: {skill.sessionDuration}</p>
//                             <p>Cost: {skill.isFree === 'Free' ? 'Free' : `$${skill.cost}`}</p>
//                             {skill.status === 'pending' && (
//                                 <button
//                                     onClick={() => openTeachSkillModal(skill)}
//                                     className="mt-2 px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
//                                 >
//                                     Edit
//                                 </button>
//                             )}
//                         </div>
//                     ))
//                 ) : (
//                     <p>No teach skills added</p>
//                 )}
//                 <h4 className="text-lg mb-2">Learn Skills</h4>
//                 {skills.learnSkills.length > 0 ? (
//                     skills.learnSkills.map(skill => (
//                         <div key={skill._id} className="p-4 bg-gray-100 rounded mb-4">
//                             <h5 className="font-bold">{skill.skillName}</h5>
//                             <p>Category: {skill.category}</p>
//                             <p>Status: {skill.status}</p>
//                             <p>Learning Goal: {skill.learningGoal}</p>
//                             <p>Preferred Times: {skill.preferredTimes.join(', ')}</p>
//                             <p>Method: {skill.method}</p>
//                             <p>Start Date: {new Date(skill.startDate).toLocaleDateString()}</p>
//                             {skill.status === 'pending' && (
//                                 <button
//                                     onClick={() => openLearnSkillModal(skill)}
//                                     className="mt-2 px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
//                                 >
//                                     Edit
//                                 </button>
//                             )}
//                         </div>
//                     ))
//                 ) : (
//                     <p>No learn skills added</p>
//                 )}
//             </div>

//             {/* Edit Profile Modal */}
//             {showProfileModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
//                         <h3 className="text-xl mb-4">Edit Profile</h3>
//                         <form onSubmit={handleProfileEdit}>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Username</label>
//                                 <input
//                                     type="text"
//                                     value={profileForm.username}
//                                     onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Email</label>
//                                 <input
//                                     type="email"
//                                     value={profileForm.email}
//                                     onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Bio</label>
//                                 <textarea
//                                     value={profileForm.bio}
//                                     onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Location</label>
//                                 <input
//                                     type="text"
//                                     value={profileForm.location}
//                                     onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Phone</label>
//                                 <input
//                                     type="text"
//                                     value={profileForm.phone}
//                                     onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>
//                             <div className="flex justify-end space-x-2">
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowProfileModal(false)}
//                                     className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button
//                                     type="submit"
//                                     className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//                                 >
//                                     Save
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//             {/* Edit Teach Skill Modal */}
//             {showTeachSkillModal && selectedSkill && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
//                         <h3 className="text-xl mb-4">Edit Teach Skill</h3>
//                         <form onSubmit={handleTeachSkillEdit}>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Skill Name</label>
//                                 <input
//                                     type="text"
//                                     value={teachSkillForm.skillName}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, skillName: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Category</label>
//                                 <input
//                                     type="text"
//                                     value={teachSkillForm.category}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, category: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Description</label>
//                                 <textarea
//                                     value={teachSkillForm.description}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, description: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Available Times (comma-separated)</label>
//                                 <input
//                                     type="text"
//                                     value={teachSkillForm.availableTimes.join(', ')}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, availableTimes: e.target.value.split(', ') })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Method</label>
//                                 <input
//                                     type="text"
//                                     value={teachSkillForm.method}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, method: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Days of Teaching</label>
//                                 <input
//                                     type="text"
//                                     value={teachSkillForm.dOfTeaching}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, dOfTeaching: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Session Duration</label>
//                                 <input
//                                     type="text"
//                                     value={teachSkillForm.sessionDuration}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, sessionDuration: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Is Free?</label>
//                                 <select
//                                     value={teachSkillForm.isFree}
//                                     onChange={(e) => setTeachSkillForm({ ...teachSkillForm, isFree: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 >
//                                     <option value="Free">Free</option>
//                                     <option value="Paid">Paid</option>
//                                 </select>
//                             </div>
//                             {teachSkillForm.isFree === 'Paid' && (
//                                 <div className="mb-4">
//                                     <label className="block text-gray-700">Cost</label>
//                                     <input
//                                         type="number"
//                                         value={teachSkillForm.cost}
//                                         onChange={(e) => setTeachSkillForm({ ...teachSkillForm, cost: e.target.value })}
//                                         className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                         required
//                                     />
//                                 </div>
//                             )}
//                             <div className="flex justify-end space-x-2">
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         setShowTeachSkillModal(false);
//                                         setSelectedSkill(null);
//                                     }}
//                                     className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button
//                                     type="submit"
//                                     className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//                                 >
//                                     Save
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//             {/* Edit Learn Skill Modal */}
//             {showLearnSkillModal && selectedSkill && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
//                         <h3 className="text-xl mb-4">Edit Learn Skill</h3>
//                         <form onSubmit={handleLearnSkillEdit}>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Skill Name</label>
//                                 <input
//                                     type="text"
//                                     value={learnSkillForm.skillName}
//                                     onChange={(e) => setLearnSkillForm({ ...learnSkillForm, skillName: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Category</label>
//                                 <input
//                                     type="text"
//                                     value={learnSkillForm.category}
//                                     onChange={(e) => setLearnSkillForm({ ...learnSkillForm, category: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Learning Goal</label>
//                                 <textarea
//                                     value={learnSkillForm.learningGoal}
//                                     onChange={(e) => setLearnSkillForm({ ...learnSkillForm, learningGoal: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Preferred Times (comma-separated)</label>
//                                 <input
//                                     type="text"
//                                     value={learnSkillForm.preferredTimes.join(', ')}
//                                     onChange={(e) => setLearnSkillForm({ ...learnSkillForm, preferredTimes: e.target.value.split(', ') })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Method</label>
//                                 <input
//                                     type="text"
//                                     value={learnSkillForm.method}
//                                     onChange={(e) => setLearnSkillForm({ ...learnSkillForm, method: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700">Start Date</label>
//                                 <input
//                                     type="date"
//                                     value={learnSkillForm.startDate}
//                                     onChange={(e) => setLearnSkillForm({ ...learnSkillForm, startDate: e.target.value })}
//                                     className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
//                                     required
//                                 />
//                             </div>
//                             <div className="flex justify-end space-x-2">
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         setShowLearnSkillModal(false);
//                                         setSelectedSkill(null);
//                                     }}
//                                     className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button
//                                     type="submit"
//                                     className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//                                 >
//                                     Save
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Profile;
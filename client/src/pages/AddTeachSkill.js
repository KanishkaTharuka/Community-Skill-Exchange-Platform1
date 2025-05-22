// import { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const AddTeachSkill = () => {
//     const [formData, setFormData] = useState({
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
//     const [error, setError] = useState('');
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         if (type === 'checkbox') {
//             setFormData(prev => ({
//                 ...prev,
//                 availableTimes: checked
//                     ? [...prev.availableTimes, value]
//                     : prev.availableTimes.filter(time => time !== value),
//             }));
//         } else {
//             setFormData(prev => ({ ...prev, [name]: value }));
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             await axios.post(`${process.env.REACT_APP_API_URL}/skills/teach`, formData, {
//                 headers: { 'x-auth-token': localStorage.getItem('token') },
//             });
//             navigate('/profile');
//         } catch (err) {
//             setError(err.response?.data?.msg || 'Failed to submit skill');
//         }
//     };

//     return (
//         <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
//             <h2 className="text-2xl mb-6">Add Teach Skill</h2>
//             {error && <p className="text-red-500 mb-4">{error}</p>}
//             <form onSubmit={handleSubmit}>
//                 <div className="mb-4">
//                     <label className="block mb-1">Skill Name</label>
//                     <input
//                         type="text"
//                         name="skillName"
//                         value={formData.skillName}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     />
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Category</label>
//                     <select
//                         name="category"
//                         value={formData.category}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     >
//                         <option value="">Select Category</option>
//                         <option value="Music">Music</option>
//                         <option value="Design">Design</option>
//                         <option value="Programming">Programming</option>
//                         <option value="Cooking">Cooking</option>
//                         <option value="Other">Other</option>
//                     </select>
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Description</label>
//                     <textarea
//                         name="description"
//                         value={formData.description}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     ></textarea>
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Available Times</label>
//                     {['Morning', 'Afternoon', 'Evening', 'Weekends'].map(time => (
//                         <label key={time} className="block">
//                             <input
//                                 type="checkbox"
//                                 name="availableTimes"
//                                 value={time}
//                                 checked={formData.availableTimes.includes(time)}
//                                 onChange={handleChange}
//                                 className="mr-2"
//                             />
//                             {time}
//                         </label>
//                     ))}
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Method</label>
//                     <select
//                         name="method"
//                         value={formData.method}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     >
//                         <option value="">Select Method</option>
//                         <option value="Online">Online</option>
//                         <option value="Physical">Physical</option>
//                         <option value="Both">Both</option>
//                     </select>
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Days of Teaching</label>
//                     <input
//                         type="text"
//                         name="dOfTeaching"
//                         value={formData.dOfTeaching}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     />
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Session Duration</label>
//                     <input
//                         type="text"
//                         name="sessionDuration"
//                         value={formData.sessionDuration}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     />
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Is Free?</label>
//                     <select
//                         name="isFree"
//                         value={formData.isFree}
//                         onChange={handleChange}
//                         className="w-full p-2 border rounded"
//                         required
//                     >
//                         <option value="Free">Free</option>
//                         <option value="Paid">Paid</option>
//                     </select>
//                 </div>
//                 {formData.isFree === 'Paid' && (
//                     <div className="mb-4">
//                         <label className="block mb-1">Cost</label>
//                         <input
//                             type="number"
//                             name="cost"
//                             value={formData.cost}
//                             onChange={handleChange}
//                             className="w-full p-2 border rounded"
//                             required
//                         />
//                     </div>
//                 )}
//                 <button type="submit" className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
//                     Submit Teach Skill
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default AddTeachSkill;
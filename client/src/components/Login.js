import { useState } from 'react';
   import axios from 'axios';
   
   const Login = ({ navigate }) => {
       const [email, setEmail] = useState('');
       const [password, setPassword] = useState('');
       const [error, setError] = useState('');
   
       const handleSubmit = async (e) => {
           e.preventDefault();
           try {
               const res = await axios.post(`${process.env.REACT_APP_API_URL}/auth/login`, { email, password });
               localStorage.setItem('token', res.data.token);
               localStorage.setItem('userId', res.data.userId);
               navigate('/admin/profile');
           } catch (err) {
               setError('Invalid credentials');
           }
       };
   
       return (
           <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
               <h2 className="text-2xl mb-6">Login</h2>
               {error && <p className="text-red-500">{error}</p>}
               <div className="mb-4">
                   <label className="block text-gray-700">Email</label>
                   <input
                       type="email"
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       className="w-full p-2 border rounded"
                       required
                   />
               </div>
               <div className="mb-4">
                   <label className="block text-gray-700">Password</label>
                   <input
                       type="password"
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       className="w-full p-2 border rounded"
                       required
                   />
               </div>
               <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
                   Login
               </button>
           </form>
       );
   };
   export default Login;
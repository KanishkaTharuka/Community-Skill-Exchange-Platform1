import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import AddTeachSkill from './components/AddTeachSkill';
import AddLearnSkill from './components/AddLearnSkill';
import AdminUsers from './pages/AdminUsers';
import AdminSkills from './pages/AdminSkillsPage';
import Cart from './pages/Cart';
import SkillDetails from './components/SkillDetails';
import AdminProfile from './pages/AdminProfile';
import HomePage from './pages/HomePage';
import AdminContact from './components/AdminContact';
import UserContactDetails from './components/UserContactDetails';
import Footer from './components/PlatformFooter';

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/admin-login" element={<AdminLoginPage />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/skills" element={<AdminSkills />} />
                <Route path="/add-teach-skill" element={<AddTeachSkill />} />
                <Route path="/add-learn-skill" element={<AddLearnSkill />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/skill/:id" element={<SkillDetails />} />
                <Route path="/admin/profile" element={<AdminProfile />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/admin/contact" element={<AdminContact />} />
                <Route path="/user/contact" element={<UserContactDetails />} />

            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
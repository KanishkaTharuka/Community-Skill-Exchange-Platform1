import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import {
  FaUser,
  FaShoppingCart,
  FaSignInAlt,
  FaUserPlus,
  FaBars,
  FaTimes,
  FaHome,
  FaChartLine,
  FaUsers,
  FaTools,
  FaSignOutAlt,
  FaCalendarAlt,
  FaBell,
  FaChartBar,
  FaStar,
  FaCog,
} from 'react-icons/fa';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const [isOpen, setIsOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [user, setUserData] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Fetch cart count and user data
    const fetchUserData = async () => {
        if (!token) {
            setCartCount(0);
            setUserData(null);
            return;
        }

        try {
            // Fetch cart count
            const cartRes = await axios.get(`${process.env.REACT_APP_API_URL}/cart`, {
                headers: { 'x-auth-token': token },
            });
            setCartCount(cartRes.data.items.length);

            // Fetch user data
            const userRes = await axios.get(`${process.env.REACT_APP_API_URL}/user/profile`, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            setUserData(userRes.data); // Assuming userRes.data contains user info including the photo
        } catch (err) {
            console.error('Fetch data failed:', err.message);
            setCartCount(0);
            setUserData(null);
        }
    };

    useEffect(() => {
        fetchUserData();
    }, [token]);

    // Decode JWT token
    let userRole = null;
    let username = null;
    let userEmail = null;
    let photo = null;
    if (token) {
        try {
            const decoded = jwtDecode(token);
            userRole = decoded.role;
            username = decoded.name || decoded.username;
            userEmail = decoded.email || 'admin@example.com';
            photo = decoded.photo || null;
        } catch (error) {
            console.error('Invalid token', error);
            handleLogout();
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token');
        setCartCount(0);
        setUserData(null);
        navigate('/login');
        setIsOpen(false);
        setMobileMenuOpen(false);
    };

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    // User Navigation Bar
    const UserNavbar = () => (
        <nav className="bg-gray-800 rounded-lg shadow-lg mx-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Left side - Logo */}
                    <div className="flex items-center">
                        <Link to="/home" className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-bold text-white">
                                Web Creative
                            </span>
                        </Link>
                        <div className="hidden md:ml-6 md:flex md:space-x-8">
                            <Link
                                to="/home"
                                className="text-white hover:text-gray-200 inline-flex items-center px-1 pt-1 text-sm font-medium"
                            >
                                <FaHome className="mr-1" /> Home
                            </Link>
                            <Link
                                to="/"
                                className="text-white hover:text-gray-200 inline-flex items-center px-1 pt-1 text-sm font-medium"
                            >
                                Skills
                            </Link>
                            <Link
                                to="/about"
                                className="text-white hover:text-gray-200 inline-flex items-center px-1 pt-1 text-sm font-medium"
                            >
                                About
                            </Link>
                            <Link
                                to="/services"
                                className="text-white hover:text-gray-200 inline-flex items-center px-1 pt-1 text-sm font-medium"
                            >
                                Services
                            </Link>
                            <Link
                                to="/contact"
                                className="text-white hover:text-gray-200 inline-flex items-center px-1 pt-1 text-sm font-medium"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>

                     {/* Right side - Navigation items  */}
                    <div className="hidden md:flex items-center space-x-4">
                        {token ? (
                            <>
                                <Link 
                                    to="/cart" 
                                    className="relative text-white hover:text-gray-200 p-2 rounded-full hover:bg-teal-700 transition-colors"
                                >
                                    <FaShoppingCart className="h-5 w-5" />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>

                                <Link to="/profile" className="flex items-center space-x-2">
                                    <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-teal-600 font-bold">
                                        {username?.charAt(0).toUpperCase() || <FaUser />}
                                    </div>
                                    <span className="text-white text-sm font-medium">{username || 'User'}</span>
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 rounded-md transition-colors"
                                >
                                    <FaSignOutAlt className="mr-2" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-teal-600 bg-white hover:bg-gray-100 transition-colors"
                                >
                                    <FaSignInAlt className="mr-2" /> Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-black bg-yellow-400 hover:bg-yellow-500 transition-colors"
                                >
                                    <FaUserPlus className="mr-2" /> Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex items-center md:hidden">
                        <button
                            onClick={toggleMobileMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-200 hover:bg-teal-700 focus:outline-none"
                        >
                            {mobileMenuOpen ? (
                                <FaTimes className="h-6 w-6" />
                            ) : (
                                <FaBars className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-teal-600 rounded-b-lg shadow-lg">
                    <div className="pt-2 pb-3 space-y-1">
                        <Link
                            to="/"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700"
                        >
                            Home
                        </Link>
                        <Link
                            to="/about"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700"
                        >
                            About
                        </Link>
                        <Link
                            to="/services"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700"
                        >
                            Services
                        </Link>
                        <Link
                            to="/contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700"
                        >
                            Contact
                        </Link>
                        {token ? (
                            <>
                                <Link
                                    to="/cart"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700"
                                >
                                    <FaShoppingCart className="mr-2" /> Cart
                                    {cartCount > 0 && (
                                        <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                                <Link
                                    to="/profile"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700"
                                >
                                    Profile
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-white flex items-center"
                                >
                                    <FaSignOutAlt className="mr-2" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700 flex items-center"
                                >
                                    <FaSignInAlt className="mr-2" /> Login
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block pl-3 pr-4 py-2 text-base font-medium text-white hover:bg-teal-700 flex items-center"
                                >
                                    <FaUserPlus className="mr-2" /> Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );    // Admin Sidebar    
    const AdminSidebar = () => (
        <div>
            {/* Sidebar */}
            <div
                className="fixed z-30 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen transition-all duration-500 ease-in-out rounded-r-xl group w-20 hover:w-64 shadow-2xl"
            >
                <div className="p-4 flex items-center justify-between border-b border-yellow-500/30">
                    <Link to="/" className="text-xl font-bold flex items-center space-x-2">
                        <FaTools className="h-6 w-6 text-white-400" />
                        <span className="text-white-400 hidden group-hover:block transition-all duration-300">SKILLSWAP</span>
                    </Link>
                    <button
                        onClick={toggleSidebar}
                        className="md:hidden text-white hover:text-yellow-400 transition-colors"
                    >
                        <FaTimes className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-4">
                    {/* Profile Section */}
                    <div className="flex items-center space-x-4 mb-6 hover:space-x-4 hover:mb-6 pb-3 pt-3 hover:bg-gradient-to-r hover:backdrop-blur-sm hover:rounded-xl hover:from-gray-700/60 hover:to-gray-800/60 transition-all duration-300 shadow-lg hover:border hover:border-gray-700/50">
                        <div className=" center w-12 h-12 rounded-full overflow-hidden border-2 border-blue-600 group-hover:w-16 group-hover:h-16 transition-all duration-300 flex-shrink-0">
                            {user?.photo ? (
                                <img
                                    src={`${process.env.REACT_APP_API_URL}${user.photo}`}
                                    alt="Admin Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                                    <FaUser className="text-yellow-400 text-xl group-hover:text-2xl transition-all duration-300" />
                                </div>
                            )}
                        </div>
                        
                        <div className="hidden group-hover:block transition-all duration-300">
                            <h3 className="text-lg font-semibold text-blue-600">{username || 'Admin'}</h3>
                            <p className="text-sm text-gray-400">{userEmail || 'admin@example.com'}</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <Link
                            to="/admin/profile"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item"
                        >
                            <FaChartLine className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Profile</span>
                        </Link>
                        <Link
                            to="/admin/users"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item"
                        >
                            <FaUsers className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Users</span>
                        </Link>
                        <Link
                            to="/admin/skills"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item"
                        >
                            <FaStar className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Skills</span>
                        </Link>
                        <Link
                            to="/admin-dashboard"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item"
                        >
                            <FaChartBar className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Dashboard</span>
                        </Link>
                        <Link
                            to="/admin/contact"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item"
                        >
                            <FaCog className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Contact US</span>
                        </Link>
                        <Link
                            to="/admin/settings"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item"
                        >
                            <FaCog className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Settings</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700/50 hover:border-l-2 hover:border-blue-400 transition-all duration-500 group/item text-left mt-8"
                        >
                            <FaSignOutAlt className="w-6 h-6 text-gray-400 group-hover/item:text-blue-400 transition-colors" />
                            <span className="hidden group-hover:block text-gray-300 group-hover/item:text-blue-400">Logout</span>
                        </button>
                    </nav>
                </div>
            </div>

            {/* Main content area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                <header className="bg-white shadow-sm z-20">
                    <div className="flex items-center justify-between px-4 py-3">
                        <button
                            onClick={toggleSidebar}
                            className="text-gray-500 hover:text-blue-600 focus:outline-none transition-colors"
                        >
                            <FaBars className="h-6 w-6" />
                        </button>
                    </div>
                </header>
            </div>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20"
                    onClick={toggleSidebar}
                />
            )}
        </div>
    );

    return userRole === 'admin' ? <AdminSidebar /> : <UserNavbar />;
};

export default Navbar;
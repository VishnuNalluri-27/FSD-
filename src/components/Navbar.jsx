import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Menu, User, LogOut, ChevronDown, BookOpen } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { notifications as dummyNotifications } from '../data/userData';

export default function Navbar({ onToggleSidebar, onToggleMobileSidebar }) {
    const { user, logout } = useAuth();
    const [showProfile, setShowProfile] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const profileRef = useRef(null);
    const notifRef = useRef(null);

    useEffect(() => {
        function handleClick(e) {
            if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
            if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const roleLabels = { admin: 'Admin', educator: 'Educator', citizen: 'Citizen', legal: 'Legal Expert' };
    const roleColors = {
        admin: 'bg-red-100 text-red-700',
        educator: 'bg-blue-100 text-blue-700',
        citizen: 'bg-tricolor-green-100 text-tricolor-green-700',
        legal: 'bg-purple-100 text-purple-700',
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-16 backdrop-blur-md shadow-md" style={{ background: 'linear-gradient(90deg, rgba(255,153,51,0.25) 0%, rgba(255,255,255,0.97) 30%, rgba(255,255,255,0.97) 70%, rgba(19,136,8,0.25) 100%)', borderBottom: '3px solid transparent', borderImage: 'linear-gradient(90deg, #FF9933, #FF9933 33%, #FFFFFF 33%, #FFFFFF 40%, #000080 40%, #000080 60%, #FFFFFF 60%, #FFFFFF 67%, #138808 67%, #138808) 1' }}>
            <div className="flex items-center justify-between h-full px-4 md:px-6">
                {/* Left: Logo + Toggle */}
                <div className="flex items-center gap-3">
                    <button onClick={onToggleMobileSidebar} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition">
                        <Menu size={20} />
                    </button>
                    <button onClick={onToggleSidebar} className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 transition">
                        <Menu size={20} />
                    </button>
                    <Link to="/app" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-saffron-500 via-white to-tricolor-green-500 flex items-center justify-center shadow-md">
                            <BookOpen size={16} className="text-navy-500" />
                        </div>
                        <span className="hidden md:block font-display font-bold text-lg text-gradient-tricolor">
                            Constitutional 360
                        </span>
                    </Link>
                </div>

                {/* Center: Search */}
                <div className="hidden md:flex flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search articles, quizzes, discussions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm
                         focus:outline-none focus:ring-2 focus:ring-saffron-300 focus:bg-white transition-all"
                        />
                    </div>
                </div>

                {/* Right: Notifications + Profile */}
                <div className="flex items-center gap-2">
                    {/* Notifications */}
                    <div ref={notifRef} className="relative">
                        <button
                            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                            className="relative p-2 rounded-xl hover:bg-gray-100 transition"
                        >
                            <Bell size={20} className="text-gray-600" />
                            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-saffron-500 rounded-full border-2 border-white" />
                        </button>
                        <AnimatePresence>
                            {showNotifications && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                                >
                                    <div className="p-4 border-b border-gray-100">
                                        <h3 className="font-display font-semibold text-gray-800">Notifications</h3>
                                    </div>
                                    <div className="max-h-80 overflow-y-auto">
                                        {dummyNotifications.map((n) => (
                                            <div key={n.id} className={`p-4 hover:bg-gray-50 transition cursor-pointer border-b border-gray-50 ${!n.read ? 'bg-saffron-50/50' : ''}`}>
                                                <p className="text-sm font-medium text-gray-800">{n.title}</p>
                                                <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-3 text-center border-t border-gray-100">
                                        <button className="text-sm text-saffron-600 font-medium hover:underline">View all notifications</button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Profile */}
                    <div ref={profileRef} className="relative">
                        <button
                            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 transition"
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-saffron-400 to-tricolor-green-500 flex items-center justify-center text-white font-semibold text-sm">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-sm font-medium text-gray-700 leading-tight">{user?.name}</p>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${roleColors[user?.role] || ''}`}>
                                    {roleLabels[user?.role] || user?.role}
                                </span>
                            </div>
                            <ChevronDown size={14} className="hidden md:block text-gray-400" />
                        </button>
                        <AnimatePresence>
                            {showProfile && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                                >
                                    <div className="p-4 border-b border-gray-100">
                                        <p className="font-semibold text-gray-800">{user?.name}</p>
                                        <p className="text-xs text-gray-500">{user?.email}</p>
                                    </div>
                                    <div className="py-2">
                                        <Link to="/app/profile" onClick={() => setShowProfile(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                                            <User size={16} /> Profile
                                        </Link>

                                    </div>
                                    <div className="border-t border-gray-100 py-2">
                                        <button onClick={logout}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition w-full">
                                            <LogOut size={16} /> Sign Out
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </nav>
    );
}

import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    LayoutDashboard, BookOpen, HelpCircle, Trophy, MessageSquare,
    User, Bot, Clock, Lightbulb, Bookmark, Scale,
    Users, Shield, BarChart3, GraduationCap, Video, FileText, X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const allLinks = {
    common: [
        { to: '/app', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { to: '/app/explorer', icon: BookOpen, label: 'Constitution Explorer' },
        { to: '/app/quizzes', icon: HelpCircle, label: 'Quizzes' },
        { to: '/app/leaderboard', icon: Trophy, label: 'Leaderboard' },
        { to: '/app/discussions', icon: MessageSquare, label: 'Discussions' },
        { to: '/app/amendments', icon: Clock, label: 'Amendment Timeline' },
        { to: '/app/scenarios', icon: Lightbulb, label: 'Know Your Rights' },
        { to: '/app/ai-assistant', icon: Bot, label: 'Vidhi Mitra' },
        { to: '/app/profile', icon: User, label: 'Profile' },
    ],
    admin: [
        { to: '/app', icon: LayoutDashboard, label: 'Admin Dashboard', end: true },
        { to: '/app/explorer', icon: BookOpen, label: 'Content Management' },
        { to: '/app/leaderboard', icon: BarChart3, label: 'Analytics' },
        { to: '/app/discussions', icon: MessageSquare, label: 'Moderation' },
        { to: '/app/quizzes', icon: HelpCircle, label: 'Quizzes' },
        { to: '/app/amendments', icon: Clock, label: 'Amendment Timeline' },
        { to: '/app/ai-assistant', icon: Bot, label: 'Vidhi Mitra' },
        { to: '/app/profile', icon: User, label: 'Profile' },
    ],
    educator: [
        { to: '/app', icon: LayoutDashboard, label: 'Educator Dashboard', end: true },
        { to: '/app/explorer', icon: BookOpen, label: 'Create Lessons' },
        { to: '/app/quizzes', icon: HelpCircle, label: 'Create Quizzes' },
        { to: '/app/leaderboard', icon: Trophy, label: 'Learner Stats' },
        { to: '/app/discussions', icon: MessageSquare, label: 'Discussions' },
        { to: '/app/amendments', icon: Clock, label: 'Amendment Timeline' },
        { to: '/app/ai-assistant', icon: Bot, label: 'Vidhi Mitra' },
        { to: '/app/profile', icon: User, label: 'Profile' },
    ],
    citizen: [
        { to: '/app', icon: LayoutDashboard, label: 'My Dashboard', end: true },
        { to: '/app/explorer', icon: BookOpen, label: 'Learn Constitution' },
        { to: '/app/quizzes', icon: HelpCircle, label: 'Take Quizzes' },
        { to: '/app/leaderboard', icon: Trophy, label: 'Leaderboard' },
        { to: '/app/discussions', icon: MessageSquare, label: 'Discussions' },
        { to: '/app/amendments', icon: Clock, label: 'Amendment Timeline' },
        { to: '/app/scenarios', icon: Lightbulb, label: 'Know Your Rights' },
        { to: '/app/ai-assistant', icon: Bot, label: 'Vidhi Mitra' },
        { to: '/app/profile', icon: User, label: 'Profile' },
    ],
    legal: [
        { to: '/app', icon: LayoutDashboard, label: 'Legal Dashboard', end: true },
        { to: '/app/explorer', icon: Scale, label: 'Legal Articles' },
        { to: '/app/quizzes', icon: HelpCircle, label: 'Quizzes' },
        { to: '/app/discussions', icon: MessageSquare, label: 'Legal Q&A' },
        { to: '/app/amendments', icon: Clock, label: 'Amendment Updates' },
        { to: '/app/scenarios', icon: Lightbulb, label: 'Case Scenarios' },
        { to: '/app/leaderboard', icon: Trophy, label: 'Leaderboard' },
        { to: '/app/ai-assistant', icon: Bot, label: 'Vidhi Mitra' },
        { to: '/app/profile', icon: User, label: 'Profile' },
    ],
};

export default function Sidebar({ isOpen, mobileOpen, onCloseMobile }) {
    const { user } = useAuth();
    const links = allLinks[user?.role] || allLinks.common;

    return (
        <>
            {/* Desktop sidebar */}
            <motion.aside
                animate={{ width: isOpen ? 256 : 80 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="hidden lg:flex fixed left-0 top-16 bottom-0 z-40 flex-col overflow-y-auto overflow-x-hidden"
                style={{ background: 'linear-gradient(180deg, rgba(255,153,51,0.2) 0%, rgba(255,153,51,0.12) 20%, #ffffff 45%, #ffffff 55%, rgba(19,136,8,0.12) 80%, rgba(19,136,8,0.2) 100%)', borderRight: '3px solid transparent', borderImage: 'linear-gradient(180deg, #FF9933 0%, #FF9933 33%, #FFFFFF 33%, #FFFFFF 40%, #000080 40%, #000080 60%, #FFFFFF 60%, #FFFFFF 67%, #138808 67%, #138808 100%) 1' }}
            >
                <div className="flex-1 py-4 px-3">
                    <div className="space-y-1">
                        {links.map((link) => (
                            <NavLink
                                key={link.to + link.label}
                                to={link.to}
                                end={link.end}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''} ${!isOpen ? 'justify-center px-2' : ''}`
                                }
                            >
                                <link.icon size={20} className="flex-shrink-0" />
                                {isOpen && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-sm font-medium whitespace-nowrap"
                                    >
                                        {link.label}
                                    </motion.span>
                                )}
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* Streak indicator at bottom */}
                {isOpen && (
                    <div className="p-4 border-t border-gray-100">
                        <div className="bg-gradient-to-r from-saffron-50 to-tricolor-green-50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">🔥</span>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">{user?.streak || 0} Day Streak</p>
                                    <p className="text-xs text-gray-500">Keep learning daily!</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                    className="bg-gradient-to-r from-saffron-400 to-tricolor-green-500 h-1.5 rounded-full transition-all duration-500"
                                    style={{ width: `${Math.min((user?.streak || 0) / 30 * 100, 100)}%` }}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </motion.aside>

            {/* Mobile sidebar */}
            <motion.aside
                initial={{ x: -280 }}
                animate={{ x: mobileOpen ? 0 : -280 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-[280px] flex flex-col bg-white shadow-2xl"
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <span className="font-display font-bold text-lg text-gradient-tricolor">Constitutional 360</span>
                    <button onClick={onCloseMobile} className="p-2 rounded-lg hover:bg-gray-100">
                        <X size={20} />
                    </button>
                </div>
                <div className="flex-1 py-4 px-3 overflow-y-auto">
                    <div className="space-y-1">
                        {links.map((link) => (
                            <NavLink
                                key={link.to + link.label}
                                to={link.to}
                                end={link.end}
                                onClick={onCloseMobile}
                                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                            >
                                <link.icon size={20} />
                                <span className="text-sm font-medium">{link.label}</span>
                            </NavLink>
                        ))}
                    </div>
                </div>
            </motion.aside>
        </>
    );
}

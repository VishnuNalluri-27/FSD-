import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Edit2, Save, Trophy, BookOpen, HelpCircle, Flame, Clock, Star, Upload, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProgressRing from '../components/ProgressRing';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
    const { user, updateProfile } = useAuth();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
    const [profilePic, setProfilePic] = useState(user?.profilePic || null);
    const fileInputRef = useRef(null);

    const handleSave = () => {
        updateProfile({ name: form.name, email: form.email, profilePic });
        setEditing(false);
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfilePic(reader.result);
                updateProfile({ ...user, profilePic: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const removePhoto = () => {
        setProfilePic(null);
        updateProfile({ ...user, profilePic: null });
    };

    const roleLabels = { admin: 'Admin', educator: 'Educator', citizen: 'Citizen', legal: 'Legal Expert' };
    const stats = [
        { icon: BookOpen, label: 'Articles Read', value: user?.articlesRead || 23, color: 'text-saffron-500' },
        { icon: HelpCircle, label: 'Quizzes Done', value: user?.quizzesCompleted || 8, color: 'text-tricolor-green-500' },
        { icon: Trophy, label: 'Points', value: user?.points || 890, color: 'text-navy-500' },
        { icon: Flame, label: 'Streak', value: `${user?.streak || 7} days`, color: 'text-red-500' },
        { icon: Clock, label: 'Time Spent', value: '14h 32m', color: 'text-purple-500' },
        { icon: Star, label: 'Rank', value: '#7', color: 'text-amber-500' },
    ];

    const achievements = [
        { icon: '🌟', title: 'Getting Started', desc: 'Completed your first lesson', earned: true },
        { icon: '🔥', title: '7-Day Streak', desc: 'Learned for 7 consecutive days', earned: true },
        { icon: '📚', title: 'Bookworm', desc: 'Read 20 articles', earned: true },
        { icon: '🧠', title: 'Quiz Master', desc: 'Scored 100% on 5 quizzes', earned: true },
        { icon: '💬', title: 'Active Citizen', desc: 'Started 10 discussions', earned: false },
        { icon: '🏅', title: 'Constitution Expert', desc: 'Complete all learning modules', earned: false },
        { icon: '🏆', title: 'Top Leaderboard', desc: 'Reach rank #1', earned: false },
        { icon: '🎯', title: '30-Day Streak', desc: 'Learned for 30 consecutive days', earned: false },
    ];

    // Weekly streak timetable
    const streakDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const streakData = [
        { day: 'Mon', completed: true, minutes: 25, topic: 'Fundamental Rights' },
        { day: 'Tue', completed: true, minutes: 18, topic: 'Article 21' },
        { day: 'Wed', completed: true, minutes: 32, topic: 'DPSP Quiz' },
        { day: 'Thu', completed: true, minutes: 15, topic: 'Preamble' },
        { day: 'Fri', completed: true, minutes: 22, topic: 'Amendment Timeline' },
        { day: 'Sat', completed: true, minutes: 40, topic: 'Know Your Rights' },
        { day: 'Sun', completed: false, minutes: 0, topic: 'Not started' },
    ];

    return (
        <PageTransition>
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Profile Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 bg-gradient-to-br from-saffron-50/40 via-white to-tricolor-green-50/40">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div className="relative group">
                            {profilePic ? (
                                <div className="relative">
                                    <img src={profilePic} alt="Profile" className="w-24 h-24 rounded-2xl object-cover shadow-lg border-2 border-saffron-200" />
                                    <button onClick={removePhoto} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-md">
                                        <X size={12} className="text-white" />
                                    </button>
                                </div>
                            ) : (
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-saffron-400 to-tricolor-green-500 flex items-center justify-center text-white text-3xl font-display font-bold shadow-lg">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                            )}
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition border border-gray-200"
                            >
                                <Camera size={14} className="text-gray-600" />
                            </button>
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                            {editing ? (
                                <div className="space-y-3">
                                    <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                        className="input-field text-lg font-semibold" placeholder="Your name" />
                                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                                        className="input-field text-sm" placeholder="Your email" />
                                    <div className="flex gap-2">
                                        <button onClick={handleSave} className="btn-primary !px-4 !py-2 text-sm flex items-center gap-2">
                                            <Save size={14} /> Save Changes
                                        </button>
                                        <button onClick={() => setEditing(false)} className="btn-outline !px-4 !py-2 text-sm">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-display font-bold text-gray-800">{user?.name}</h2>
                                    <p className="text-gray-500">{user?.email}</p>
                                    <div className="flex items-center gap-3 mt-2 justify-center sm:justify-start">
                                        <span className="badge-saffron">{roleLabels[user?.role]}</span>
                                        <span className="text-sm text-gray-500">Joined {user?.joinedDate || 'Recently'}</span>
                                    </div>
                                    <div className="flex gap-2 mt-3 justify-center sm:justify-start">
                                        <button onClick={() => setEditing(true)} className="text-sm text-saffron-600 font-medium flex items-center gap-1 hover:underline">
                                            <Edit2 size={14} /> Edit Profile
                                        </button>
                                        <button onClick={() => fileInputRef.current?.click()} className="text-sm text-tricolor-green-600 font-medium flex items-center gap-1 hover:underline">
                                            <Upload size={14} /> Upload Photo
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="hidden md:block">
                            <ProgressRing progress={42} size={100} color="#FF9933" label="Overall" sublabel="Progress" />
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h3 className="text-xl font-display font-semibold text-gray-800 mb-4">Your Stats</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {stats.map((s, i) => (
                            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
                                className="glass-card p-4 text-center hover:shadow-card-hover transition-all">
                                <s.icon size={22} className={`mx-auto mb-2 ${s.color}`} />
                                <p className="text-xl font-display font-bold text-gray-800">{s.value}</p>
                                <p className="text-xs text-gray-500">{s.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Weekly Streak Timetable */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6 bg-gradient-to-r from-saffron-50/30 via-white to-tricolor-green-50/30">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-display font-semibold text-gray-800 flex items-center gap-2">
                            🔥 Weekly Streak Timetable
                        </h3>
                        <span className="badge-saffron">{user?.streak || 7} day streak</span>
                    </div>
                    <div className="grid grid-cols-7 gap-3">
                        {streakData.map((d, i) => (
                            <motion.div
                                key={d.day}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 + i * 0.05 }}
                                className={`text-center p-3 rounded-xl border-2 transition-all ${d.completed
                                        ? 'bg-gradient-to-b from-tricolor-green-50 to-tricolor-green-100 border-tricolor-green-300'
                                        : 'bg-gray-50 border-gray-200 border-dashed'
                                    }`}
                            >
                                <p className="text-xs font-semibold text-gray-600 mb-1">{d.day}</p>
                                <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center mb-1 ${d.completed ? 'bg-tricolor-green-500 text-white' : 'bg-gray-200 text-gray-400'
                                    }`}>
                                    {d.completed ? '✓' : '—'}
                                </div>
                                {d.completed && (
                                    <>
                                        <p className="text-[10px] text-tricolor-green-600 font-medium">{d.minutes}m</p>
                                        <p className="text-[9px] text-gray-500 truncate">{d.topic}</p>
                                    </>
                                )}
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                                <div className="w-3 h-3 rounded bg-tricolor-green-500" />
                                <span className="text-xs text-gray-500">Completed</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="w-3 h-3 rounded bg-gray-200 border border-dashed border-gray-300" />
                                <span className="text-xs text-gray-500">Pending</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">Total: <span className="font-semibold text-tricolor-green-600">152 minutes</span> this week</p>
                    </div>
                </motion.div>

                {/* Learning Progress */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                    <h3 className="text-xl font-display font-semibold text-gray-800 mb-6">Learning Progress</h3>
                    <div className="space-y-4">
                        {[
                            { label: 'Fundamental Rights', progress: 65, total: 10, completed: 6, color: 'bg-saffron-400' },
                            { label: 'Directive Principles', progress: 30, total: 8, completed: 2, color: 'bg-tricolor-green-400' },
                            { label: 'Fundamental Duties', progress: 80, total: 11, completed: 9, color: 'bg-navy-500' },
                            { label: 'Constitutional History', progress: 50, total: 6, completed: 3, color: 'bg-purple-400' },
                            { label: 'Amendments', progress: 20, total: 10, completed: 2, color: 'bg-blue-400' },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                    <span className="text-sm text-gray-500">{item.completed}/{item.total} completed</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-3">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.progress}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className={`h-3 rounded-full ${item.color}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Achievements */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <h3 className="text-xl font-display font-semibold text-gray-800 mb-4">Achievements</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {achievements.map((a, i) => (
                            <motion.div
                                key={a.title}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 + i * 0.05 }}
                                whileHover={{ scale: 1.03 }}
                                className={`glass-card p-4 text-center transition-all ${!a.earned ? 'opacity-50 grayscale' : ''}`}
                            >
                                <span className="text-3xl">{a.icon}</span>
                                <p className="font-semibold text-gray-800 mt-2 text-sm">{a.title}</p>
                                <p className="text-xs text-gray-500 mt-1">{a.desc}</p>
                                {a.earned && <span className="badge-green text-[10px] mt-2">✓ Earned</span>}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
}

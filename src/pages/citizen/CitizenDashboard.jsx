import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, HelpCircle, Flame, Trophy, Star, Clock, Bookmark, ArrowRight, Sparkles } from 'lucide-react';
import PageTransition from '../../components/PageTransition';
import StatsCard from '../../components/StatsCard';
import ProgressRing from '../../components/ProgressRing';
import { useAuth } from '../../contexts/AuthContext';
import { dailyFacts, constitutionArticles } from '../../data/constitutionData';

export default function CitizenDashboard() {
    const { user } = useAuth();
    const [dailyFact, setDailyFact] = useState('');
    const [streakAnimation, setStreakAnimation] = useState(false);

    useEffect(() => {
        const today = new Date().getDate();
        setDailyFact(dailyFacts[today % dailyFacts.length]);
        setStreakAnimation(true);
        const t = setTimeout(() => setStreakAnimation(false), 2000);
        return () => clearTimeout(t);
    }, []);

    const recentArticles = constitutionArticles.slice(0, 4);
    const progress = 42;

    return (
        <PageTransition>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-gray-800">
                            Welcome, {user?.name?.split(' ')[0]} 👋
                        </h1>
                        <p className="text-gray-500 mt-1">Continue your constitutional learning journey</p>
                    </div>
                    <Link to="/app/explorer" className="btn-primary flex items-center gap-2 self-start">
                        Continue Learning <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Stats + Streak */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard icon={BookOpen} label="Articles Read" value={user?.articlesRead || 23} color="saffron" delay={0} />
                    <StatsCard icon={HelpCircle} label="Quizzes Completed" value={user?.quizzesCompleted || 8} color="green" delay={1} />
                    <StatsCard icon={Trophy} label="Points Earned" value={user?.points || 890} change={12} color="navy" delay={2} />
                    <StatsCard icon={Clock} label="Time Spent" value="14h" change={8} color="purple" delay={3} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Daily Fact */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-gradient-to-r from-saffron-500 to-saffron-400 rounded-2xl p-6 text-white relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-x-8 -translate-y-8" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-3">
                                    <Sparkles size={18} />
                                    <span className="text-sm font-semibold text-white/90">📅 Daily Constitutional Fact</span>
                                </div>
                                <p className="text-lg font-medium leading-relaxed">{dailyFact}</p>
                            </div>
                        </motion.div>

                        {/* Continue Reading */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-display font-semibold text-gray-800">Continue Reading</h2>
                                <Link to="/app/explorer" className="text-sm text-saffron-600 font-medium hover:underline">View all →</Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {recentArticles.map((article, i) => (
                                    <motion.div
                                        key={article.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + i * 0.1 }}
                                        whileHover={{ y: -3 }}
                                        className="p-4 bg-gray-50 rounded-xl hover:bg-saffron-50 hover:shadow-md transition-all duration-300 cursor-pointer group"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <span className="badge-saffron text-xs">{article.category}</span>
                                            <button className="opacity-0 group-hover:opacity-100 transition">
                                                <Bookmark size={16} className="text-gray-400 hover:text-saffron-500" />
                                            </button>
                                        </div>
                                        <h3 className="font-semibold text-gray-800 mb-1">{article.article}</h3>
                                        <p className="text-sm text-gray-600">{article.title}</p>
                                        <p className="text-xs text-gray-500 mt-2 line-clamp-2">{article.simplified}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Quick Actions */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { to: '/app/quizzes', icon: HelpCircle, label: 'Take Quiz', color: 'from-saffron-400 to-saffron-600' },
                                { to: '/app/flashcards', icon: Star, label: 'Flashcards', color: 'from-blue-400 to-blue-600' },
                                { to: '/app/scenarios', icon: Sparkles, label: 'Know Rights', color: 'from-tricolor-green-400 to-tricolor-green-600' },
                                { to: '/app/discussions', icon: BookOpen, label: 'Discuss', color: 'from-purple-400 to-purple-600' },
                            ].map((action) => (
                                <Link
                                    key={action.label}
                                    to={action.to}
                                    className="glass-card p-4 text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                                        <action.icon size={22} className="text-white" />
                                    </div>
                                    <p className="text-sm font-semibold text-gray-700">{action.label}</p>
                                </Link>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right sidebar */}
                    <div className="space-y-6">
                        {/* Streak */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass-card p-6 text-center"
                        >
                            <motion.div
                                animate={streakAnimation ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="text-5xl">🔥</span>
                            </motion.div>
                            <h3 className="text-3xl font-display font-bold text-gray-800 mt-2">{user?.streak || 7}</h3>
                            <p className="text-sm text-gray-500 mb-4">Day Learning Streak</p>
                            <div className="flex justify-center gap-1">
                                {Array.from({ length: 7 }, (_, i) => (
                                    <div
                                        key={i}
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold ${i < (user?.streak || 7) % 7 || (user?.streak || 7) >= 7
                                                ? 'bg-saffron-100 text-saffron-600'
                                                : 'bg-gray-100 text-gray-400'
                                            }`}
                                    >
                                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-500 mt-3">🏆 Next milestone: 14-day streak</p>
                        </motion.div>

                        {/* Progress */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6">
                            <h3 className="text-lg font-display font-semibold text-gray-800 mb-4">Learning Progress</h3>
                            <div className="flex justify-center mb-4">
                                <ProgressRing progress={progress} color="#138808" label="Completed" sublabel="of all articles" />
                            </div>
                            <div className="space-y-3 mt-4">
                                {[
                                    { label: 'Fundamental Rights', progress: 65, color: 'bg-saffron-400' },
                                    { label: 'Directive Principles', progress: 30, color: 'bg-tricolor-green-400' },
                                    { label: 'Fundamental Duties', progress: 80, color: 'bg-navy-500' },
                                ].map((item) => (
                                    <div key={item.label}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-gray-600">{item.label}</span>
                                            <span className="font-medium text-gray-800">{item.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${item.progress}%` }}
                                                transition={{ duration: 1, delay: 0.8 }}
                                                className={`h-2 rounded-full ${item.color}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Badges */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-6">
                            <h3 className="text-lg font-display font-semibold text-gray-800 mb-4">Your Badges</h3>
                            <div className="grid grid-cols-3 gap-3">
                                {['🌟 Starter', '🔥 7-Day', '📚 Reader', '🧠 Quiz Pro', '💬 Speaker', '🏅 Expert'].map((badge, i) => (
                                    <motion.div
                                        key={badge}
                                        whileHover={{ scale: 1.1 }}
                                        className={`p-3 rounded-xl text-center text-xs font-medium ${i < 4 ? 'bg-saffron-50 text-gray-700' : 'bg-gray-100 text-gray-400'
                                            }`}
                                    >
                                        {badge}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Users, Shield, GraduationCap, Scale, Sparkles, Trophy, MessageSquare, Brain, ChevronRight, Star } from 'lucide-react';

const features = [
    { icon: BookOpen, title: 'Interactive Constitution Explorer', desc: 'Browse through simplified articles with search and multilingual support', color: 'from-saffron-400 to-saffron-600' },
    { icon: Brain, title: 'AI-Powered Learning', desc: 'Get simplified explanations with our Gemini AI assistant', color: 'from-purple-400 to-purple-600' },
    { icon: Trophy, title: 'Gamified Quizzes', desc: 'Test your knowledge, earn badges, and climb the leaderboard', color: 'from-tricolor-green-400 to-tricolor-green-600' },
    { icon: MessageSquare, title: 'Discussion Forums', desc: 'Engage with experts and fellow citizens on constitutional topics', color: 'from-blue-400 to-blue-600' },
    { icon: Sparkles, title: 'Daily Learning Streaks', desc: 'Learn one constitutional concept daily and build your streak', color: 'from-amber-400 to-amber-600' },
    { icon: Shield, title: 'Know Your Rights', desc: 'Scenario-based simulations to understand your constitutional rights', color: 'from-red-400 to-red-600' },
];

const roleCards = [
    { icon: Shield, role: 'Admin', desc: 'Manage content, users, and analytics', color: 'from-red-400 to-red-600' },
    { icon: GraduationCap, role: 'Educator', desc: 'Create lessons and guide learners', color: 'from-blue-400 to-blue-600' },
    { icon: Users, role: 'Citizen', desc: 'Learn and explore the Constitution', color: 'from-tricolor-green-400 to-tricolor-green-600' },
    { icon: Scale, role: 'Legal Expert', desc: 'Provide legal insights and clarity', color: 'from-purple-400 to-purple-600' },
];

const stats = [
    { value: '448+', label: 'Articles Covered' },
    { value: '105+', label: 'Amendments Explained' },
    { value: '50K+', label: 'Active Learners' },
    { value: '200+', label: 'Expert Contributors' },
];

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-saffron-50/30 via-white to-tricolor-green-50/30">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-saffron-500 via-white to-tricolor-green-500 flex items-center justify-center shadow-md">
                            <BookOpen size={18} className="text-navy-500" />
                        </div>
                        <span className="font-display font-bold text-lg text-gradient-tricolor">Constitutional 360</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="px-5 py-2 text-sm font-semibold text-gray-700 hover:text-saffron-600 transition">
                            Sign In
                        </Link>
                        <Link to="/signup" className="btn-primary text-sm !px-5 !py-2">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-20 px-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-saffron-200/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-tricolor-green-200/30 rounded-full blur-3xl" />
                    <div className="absolute top-40 right-1/3 w-64 h-64 bg-navy-200/20 rounded-full blur-3xl" />
                </div>
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-saffron-50 border border-saffron-200 rounded-full text-sm text-saffron-700 font-medium mb-6">
                            <Star size={14} className="text-saffron-500" /> India's #1 Constitutional Awareness Platform
                        </div>
                        <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 leading-tight mb-6">
                            Know Your{' '}
                            <span className="text-gradient-tricolor">Constitution</span>
                            <br />
                            Empower Your{' '}
                            <span className="text-gradient-tricolor">Nation</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                            An interactive platform to explore the Indian Constitution, understand your fundamental rights,
                            learn about citizens' duties, and engage with constitutional experts.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/signup" className="btn-primary text-lg !px-8 !py-4 flex items-center gap-2">
                                Start Learning <ArrowRight size={20} />
                            </Link>
                            <Link to="/login" className="btn-outline text-lg !px-8 !py-4 flex items-center gap-2">
                                Explore Platform <ChevronRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-12 bg-gradient-to-r from-saffron-500 via-saffron-400 to-tricolor-green-500">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center"
                        >
                            <p className="text-3xl md:text-4xl font-display font-bold text-white">{s.value}</p>
                            <p className="text-white/80 text-sm mt-1">{s.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Everything You Need to{' '}
                            <span className="text-gradient-tricolor">Learn & Engage</span>
                        </h2>
                        <p className="text-gray-600 max-w-xl mx-auto">
                            Discover the Constitution through modern, interactive tools designed for today's digital learner.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="glass-card p-6 hover:shadow-card-hover transition-all duration-300"
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4`}>
                                    <f.icon size={22} className="text-white" />
                                </div>
                                <h3 className="text-lg font-display font-semibold text-gray-800 mb-2">{f.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Roles */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Built for{' '}
                            <span className="text-gradient-tricolor">Everyone</span>
                        </h2>
                        <p className="text-gray-600 max-w-xl mx-auto">
                            Whether you're a citizen, educator, legal expert, or administrator — there's a personalized experience for you.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roleCards.map((r, i) => (
                            <motion.div
                                key={r.role}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="glass-card p-8 text-center group cursor-pointer"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300`}>
                                    <r.icon size={28} className="text-white" />
                                </div>
                                <h3 className="text-xl font-display font-bold text-gray-800 mb-2">{r.role}</h3>
                                <p className="text-sm text-gray-500">{r.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-saffron-500 via-saffron-400 to-tricolor-green-500 rounded-3xl p-12 text-center relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJWMGgydjM0em0tNCAwSDBoMnYzNGgtMnptLTQgMEgyNHYtMmgydjJ6bS00IDBoLTJ2LTJoMnYyem0tNCAwSDE4di0yaDJ2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                                Ready to Know Your Constitution?
                            </h2>
                            <p className="text-white/90 text-lg mb-8 max-w-lg mx-auto">
                                Join thousands of learners who are becoming empowered citizens every day.
                            </p>
                            <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-saffron-600 font-display font-bold rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-lg">
                                Get Started Free <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-4 bg-gray-900 text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-saffron-500 to-tricolor-green-500 flex items-center justify-center">
                                <BookOpen size={16} className="text-white" />
                            </div>
                            <span className="font-display font-bold text-lg">Constitutional 360</span>
                        </div>
                        <p className="text-gray-400 text-sm text-center">
                            Promoting constitutional awareness across India. Built with ❤️ for every citizen.
                        </p>
                        <p className="text-gray-500 text-xs">© 2024 Constitutional 360. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

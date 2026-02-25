import { motion } from 'framer-motion';
import { BookOpen, Video, Users, TrendingUp, Plus, Calendar, Clock, Eye, Edit } from 'lucide-react';
import PageTransition from '../../components/PageTransition';
import StatsCard from '../../components/StatsCard';
import ProgressRing from '../../components/ProgressRing';
import { useAuth } from '../../contexts/AuthContext';

const lessons = [
    { id: 1, title: 'Introduction to Fundamental Rights', status: 'Published', students: 342, views: 1205, date: '2024-11-15' },
    { id: 2, title: 'Understanding Directive Principles', status: 'Draft', students: 0, views: 0, date: '2024-11-18' },
    { id: 3, title: 'The Preamble Explained', status: 'Published', students: 567, views: 2340, date: '2024-10-20' },
    { id: 4, title: 'Fundamental Duties of a Citizen', status: 'Under Review', students: 0, views: 0, date: '2024-11-19' },
];

const upcomingSessions = [
    { id: 1, title: 'Live Q&A: Right to Equality', date: 'Nov 25, 2024', time: '4:00 PM', registrations: 89 },
    { id: 2, title: 'Workshop: Constitutional Amendments', date: 'Nov 28, 2024', time: '2:00 PM', registrations: 56 },
];

export default function EducatorDashboard() {
    const { user } = useAuth();

    return (
        <PageTransition>
            <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-gray-800">Educator Dashboard</h1>
                        <p className="text-gray-500 mt-1">Create, manage, and track your educational content.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-2 self-start">
                        <Plus size={18} /> Create Lesson
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard icon={BookOpen} label="Total Lessons" value="12" change={20} color="saffron" delay={0} />
                    <StatsCard icon={Video} label="Video Sessions" value="5" change={40} color="blue" delay={1} />
                    <StatsCard icon={Users} label="Total Students" value="1,892" change={15} color="green" delay={2} />
                    <StatsCard icon={TrendingUp} label="Engagement Rate" value="87%" change={5} color="purple" delay={3} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Lessons */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 glass-card p-6">
                        <h2 className="text-xl font-display font-semibold text-gray-800 mb-6">My Lessons</h2>
                        <div className="space-y-4">
                            {lessons.map((lesson) => (
                                <div key={lesson.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800">{lesson.title}</p>
                                        <div className="flex items-center gap-4 mt-1">
                                            <span className={`badge ${lesson.status === 'Published' ? 'bg-tricolor-green-100 text-tricolor-green-700' :
                                                    lesson.status === 'Draft' ? 'bg-gray-100 text-gray-600' :
                                                        'bg-yellow-100 text-yellow-700'
                                                }`}>{lesson.status}</span>
                                            {lesson.students > 0 && <span className="text-xs text-gray-500">👥 {lesson.students} students</span>}
                                            {lesson.views > 0 && <span className="text-xs text-gray-500">👁 {lesson.views} views</span>}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <button className="p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition"><Edit size={16} /></button>
                                        <button className="p-2 rounded-lg hover:bg-gray-200 text-gray-600 transition"><Eye size={16} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Engagement */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                            <h3 className="text-lg font-display font-semibold text-gray-800 mb-4">Student Engagement</h3>
                            <div className="flex justify-center">
                                <ProgressRing progress={87} color="#FF9933" label="Engagement" sublabel="Last 30 days" />
                            </div>
                        </motion.div>

                        {/* Upcoming Sessions */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-display font-semibold text-gray-800">Upcoming Sessions</h3>
                                <button className="text-sm text-saffron-600 font-medium hover:underline">+ New</button>
                            </div>
                            <div className="space-y-4">
                                {upcomingSessions.map((session) => (
                                    <div key={session.id} className="p-4 bg-saffron-50 rounded-xl">
                                        <p className="font-medium text-gray-800 text-sm">{session.title}</p>
                                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                                            <span className="flex items-center gap-1"><Calendar size={12} /> {session.date}</span>
                                            <span className="flex items-center gap-1"><Clock size={12} /> {session.time}</span>
                                        </div>
                                        <p className="text-xs text-saffron-600 mt-1 font-medium">{session.registrations} registered</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}

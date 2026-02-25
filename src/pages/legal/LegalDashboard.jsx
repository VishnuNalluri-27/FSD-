import { motion } from 'framer-motion';
import { Scale, FileText, MessageSquare, TrendingUp, Plus, Clock, Eye, Edit, BookOpen } from 'lucide-react';
import PageTransition from '../../components/PageTransition';
import StatsCard from '../../components/StatsCard';
import { useAuth } from '../../contexts/AuthContext';

const insights = [
    { id: 1, title: 'Right to Privacy: A Comprehensive Analysis', status: 'Published', views: 2340, date: '2024-11-15' },
    { id: 2, title: 'Impact of 103rd Amendment on EWS Reservation', status: 'Published', views: 1890, date: '2024-11-10' },
    { id: 3, title: 'Article 370: Legal Implications Post-Abrogation', status: 'Draft', views: 0, date: '2024-11-18' },
];

const citizenQuestions = [
    { id: 1, question: 'Can a private company deny service based on caste?', askedBy: 'Ravi Kumar', date: '2024-11-20', status: 'Pending' },
    { id: 2, question: 'What legal remedies exist for workplace discrimination?', askedBy: 'Anita Desai', date: '2024-11-19', status: 'Answered' },
    { id: 3, question: 'Is social media censorship a violation of Article 19?', askedBy: 'Vikram Singh', date: '2024-11-18', status: 'Pending' },
];

export default function LegalDashboard() {
    const { user } = useAuth();

    return (
        <PageTransition>
            <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-gray-800">Legal Expert Dashboard</h1>
                        <p className="text-gray-500 mt-1">Provide legal insights and guide citizens on their rights.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-2 self-start">
                        <Plus size={18} /> Publish Insight
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard icon={FileText} label="Published Insights" value="24" change={18} color="purple" delay={0} />
                    <StatsCard icon={MessageSquare} label="Questions Answered" value="156" change={10} color="saffron" delay={1} />
                    <StatsCard icon={Eye} label="Total Views" value="12.4K" change={22} color="green" delay={2} />
                    <StatsCard icon={TrendingUp} label="Credibility Score" value="94%" change={3} color="navy" delay={3} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Published Insights */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
                        <h2 className="text-xl font-display font-semibold text-gray-800 mb-6">My Legal Insights</h2>
                        <div className="space-y-4">
                            {insights.map((item) => (
                                <div key={item.id} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-800">{item.title}</p>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className={`badge ${item.status === 'Published' ? 'bg-tricolor-green-100 text-tricolor-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                                    {item.status}
                                                </span>
                                                {item.views > 0 && <span className="text-xs text-gray-500">👁 {item.views} views</span>}
                                                <span className="text-xs text-gray-500"><Clock size={12} className="inline mr-1" />{item.date}</span>
                                            </div>
                                        </div>
                                        <button className="p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition"><Edit size={16} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Citizen Questions */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-display font-semibold text-gray-800">Citizen Questions</h2>
                            <span className="badge-saffron">{citizenQuestions.filter(q => q.status === 'Pending').length} pending</span>
                        </div>
                        <div className="space-y-4">
                            {citizenQuestions.map((q) => (
                                <div key={q.id} className={`p-4 rounded-xl ${q.status === 'Pending' ? 'bg-saffron-50' : 'bg-gray-50'}`}>
                                    <p className="font-medium text-gray-800 text-sm">{q.question}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <span className="text-xs text-gray-500">Asked by {q.askedBy} · {q.date}</span>
                                        <button className={`text-xs font-semibold px-3 py-1 rounded-lg transition ${q.status === 'Pending'
                                                ? 'bg-saffron-500 text-white hover:bg-saffron-600'
                                                : 'bg-tricolor-green-100 text-tricolor-green-700'
                                            }`}>
                                            {q.status === 'Pending' ? 'Answer' : '✓ Answered'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Amendment Updates */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6">
                    <h2 className="text-xl font-display font-semibold text-gray-800 mb-6">Recent Amendment Updates</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            { number: '103rd', year: '2019', title: 'EWS Reservation', desc: '10% reservation for Economically Weaker Sections' },
                            { number: '104th', year: '2020', title: 'SC/ST Reservation Extension', desc: 'Extended reservation for SCs and STs in Lok Sabha and State Assemblies' },
                            { number: '105th', year: '2021', title: 'OBC Identification', desc: 'Restored states\' power to identify socially and educationally backward classes' },
                        ].map((amend) => (
                            <div key={amend.number} className="p-5 bg-purple-50 rounded-xl hover:shadow-md transition">
                                <div className="flex items-center gap-2 mb-2">
                                    <Scale size={16} className="text-purple-600" />
                                    <span className="text-sm font-semibold text-purple-700">{amend.number} Amendment ({amend.year})</span>
                                </div>
                                <p className="font-medium text-gray-800">{amend.title}</p>
                                <p className="text-sm text-gray-600 mt-1">{amend.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
}

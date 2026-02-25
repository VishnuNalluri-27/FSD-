import { motion } from 'framer-motion';
import { Users, FileCheck, AlertTriangle, BarChart3, TrendingUp, ShieldCheck, Eye, Trash2, Check, X } from 'lucide-react';
import PageTransition from '../../components/PageTransition';
import StatsCard from '../../components/StatsCard';
import { useAuth } from '../../contexts/AuthContext';
import { dummyUsers } from '../../data/userData';

const pendingContent = [
    { id: 1, title: 'Article 370: A Complete Analysis', author: 'Prof. Sharma', type: 'Lesson', date: '2024-11-20' },
    { id: 2, title: 'Quiz: Directive Principles', author: 'Dr. Meena Iyer', type: 'Quiz', date: '2024-11-19' },
    { id: 3, title: 'Understanding the CAA', author: 'Adv. Rajesh Gupta', type: 'Article', date: '2024-11-18' },
];

const flaggedContent = [
    { id: 1, title: 'Misleading claim about Article 15', reporter: 'Vikram Singh', severity: 'High' },
    { id: 2, title: 'Incorrect amendment date', reporter: 'Anita Desai', severity: 'Medium' },
];

export default function AdminDashboard() {
    const { user } = useAuth();

    return (
        <PageTransition>
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-display font-bold text-gray-800">Admin Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back, {user?.name}. Here's your platform overview.</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard icon={Users} label="Total Users" value="1,247" change={12} color="saffron" delay={0} />
                    <StatsCard icon={FileCheck} label="Content Pieces" value="342" change={8} color="green" delay={1} />
                    <StatsCard icon={AlertTriangle} label="Flagged Items" value="5" change={-20} color="red" delay={2} />
                    <StatsCard icon={BarChart3} label="Active Sessions" value="89" change={15} color="navy" delay={3} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Content Approval */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-display font-semibold text-gray-800">Pending Approvals</h2>
                            <span className="badge-saffron">{pendingContent.length} pending</span>
                        </div>
                        <div className="space-y-4">
                            {pendingContent.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800">{item.title}</p>
                                        <p className="text-sm text-gray-500">{item.author} · {item.type} · {item.date}</p>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <button className="p-2 rounded-lg bg-tricolor-green-100 text-tricolor-green-600 hover:bg-tricolor-green-200 transition">
                                            <Check size={16} />
                                        </button>
                                        <button className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition">
                                            <X size={16} />
                                        </button>
                                        <button className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">
                                            <Eye size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Flagged Content */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-display font-semibold text-gray-800">Misinformation Flags</h2>
                            <span className="badge bg-red-100 text-red-700">{flaggedContent.length} flagged</span>
                        </div>
                        <div className="space-y-4">
                            {flaggedContent.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800">{item.title}</p>
                                        <p className="text-sm text-gray-500">Reported by {item.reporter}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className={`badge ${item.severity === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {item.severity}
                                        </span>
                                        <button className="p-2 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition shadow-sm">
                                            <ShieldCheck size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* User Management */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-display font-semibold text-gray-800">User Management</h2>
                        <button className="btn-primary !px-4 !py-2 text-sm">Add User</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 px-4 text-sm font-semibold text-gray-600">Name</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-gray-600">Email</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-gray-600">Role</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-gray-600">Points</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-gray-600">Streak</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dummyUsers.map((u) => (
                                    <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-saffron-400 to-tricolor-green-500 flex items-center justify-center text-white text-xs font-semibold">
                                                    {u.name.charAt(0)}
                                                </div>
                                                <span className="font-medium text-gray-800">{u.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600">{u.email}</td>
                                        <td className="py-3 px-4">
                                            <span className={`badge ${u.role === 'admin' ? 'bg-red-100 text-red-700' :
                                                    u.role === 'educator' ? 'bg-blue-100 text-blue-700' :
                                                        u.role === 'legal' ? 'bg-purple-100 text-purple-700' :
                                                            'bg-tricolor-green-100 text-tricolor-green-700'
                                                }`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-sm font-medium text-gray-800">{u.points}</td>
                                        <td className="py-3 px-4 text-sm">🔥 {u.streak}</td>
                                        <td className="py-3 px-4">
                                            <div className="flex gap-2">
                                                <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition"><Eye size={14} /></button>
                                                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition"><Trash2 size={14} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
}

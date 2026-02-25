import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ThumbsUp, Clock, Filter, Plus, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { discussions as dummyDiscussions } from '../data/userData';

const categoryFilters = ['All', 'Fundamental Rights', 'Constitutional Amendments', 'Current Affairs', 'Governance', 'Social Justice'];

export default function Discussions() {
    const [filter, setFilter] = useState('All');
    const [showNewThread, setShowNewThread] = useState(false);
    const [newThread, setNewThread] = useState({ title: '', content: '', category: 'Fundamental Rights' });

    const filtered = filter === 'All'
        ? dummyDiscussions
        : dummyDiscussions.filter(d => d.category === filter);

    const roleColors = {
        citizen: 'bg-tricolor-green-100 text-tricolor-green-700',
        educator: 'bg-blue-100 text-blue-700',
        legal: 'bg-purple-100 text-purple-700',
        admin: 'bg-red-100 text-red-700',
    };

    return (
        <PageTransition>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-gray-800">Discussion Forum</h1>
                        <p className="text-gray-500 mt-1">Engage with the community on constitutional topics</p>
                    </div>
                    <button onClick={() => setShowNewThread(!showNewThread)} className="btn-primary flex items-center gap-2 self-start">
                        <Plus size={18} /> New Thread
                    </button>
                </div>

                {/* New Thread Form */}
                {showNewThread && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="glass-card p-6">
                        <h3 className="text-lg font-display font-semibold text-gray-800 mb-4">Start a New Discussion</h3>
                        <div className="space-y-4">
                            <input type="text" placeholder="Discussion title..." value={newThread.title}
                                onChange={e => setNewThread({ ...newThread, title: e.target.value })} className="input-field" />
                            <textarea placeholder="Share your thoughts..." rows={4} value={newThread.content}
                                onChange={e => setNewThread({ ...newThread, content: e.target.value })}
                                className="input-field resize-none" />
                            <div className="flex items-center justify-between">
                                <select value={newThread.category} onChange={e => setNewThread({ ...newThread, category: e.target.value })}
                                    className="input-field !w-auto">
                                    {categoryFilters.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                <div className="flex gap-2">
                                    <button onClick={() => setShowNewThread(false)} className="btn-outline !px-4 !py-2 text-sm">Cancel</button>
                                    <button className="btn-primary !px-4 !py-2 text-sm flex items-center gap-2"><Send size={14} /> Post</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {categoryFilters.map(c => (
                        <button key={c} onClick={() => setFilter(c)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${filter === c ? 'bg-saffron-500 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'
                                }`}>
                            {c}
                        </button>
                    ))}
                </div>

                {/* Threads */}
                <div className="space-y-4">
                    {filtered.map((discussion, i) => (
                        <motion.div
                            key={discussion.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ y: -2 }}
                            className="glass-card p-6 cursor-pointer hover:shadow-card-hover transition-all duration-300"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron-400 to-tricolor-green-500 flex items-center justify-center text-white font-semibold text-sm">
                                            {discussion.author.charAt(0)}
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-800">{discussion.author}</span>
                                            <div className="flex items-center gap-2">
                                                <span className={`badge text-[10px] ${roleColors[discussion.role]}`}>{discussion.role}</span>
                                                <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={10} /> {discussion.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-display font-semibold text-gray-800 mb-1">{discussion.title}</h3>
                                    <p className="text-sm text-gray-500">{discussion.preview}</p>
                                    <div className="flex items-center gap-4 mt-3">
                                        <span className="badge bg-gray-100 text-gray-600 text-xs">{discussion.category}</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1"><MessageSquare size={12} /> {discussion.replies} replies</span>
                                        <span className="text-xs text-gray-500 flex items-center gap-1"><ThumbsUp size={12} /> {discussion.likes}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </PageTransition>
    );
}

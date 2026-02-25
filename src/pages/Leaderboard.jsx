import { motion } from 'framer-motion';
import { Trophy, Flame, HelpCircle, Medal } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { leaderboardData } from '../data/userData';
import { useAuth } from '../contexts/AuthContext';

export default function Leaderboard() {
    const { user } = useAuth();

    return (
        <PageTransition>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-display font-bold text-gray-800">Leaderboard</h1>
                    <p className="text-gray-500 mt-1">See who's leading the constitutional awareness journey</p>
                </div>

                {/* Top 3 Podium */}
                <div className="flex items-end justify-center gap-4 mb-8">
                    {[1, 0, 2].map((rank, i) => {
                        const entry = leaderboardData[rank];
                        if (!entry) return null;
                        const heights = ['h-32', 'h-40', 'h-24'];
                        const colors = [
                            'from-gray-300 to-gray-400',
                            'from-saffron-400 to-saffron-600',
                            'from-amber-600 to-amber-700',
                        ];
                        return (
                            <motion.div
                                key={entry.rank}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.15 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-saffron-400 to-tricolor-green-500 flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-lg mb-2">
                                    {entry.name.charAt(0)}
                                </div>
                                <p className="text-sm font-semibold text-gray-800 text-center mb-1 w-20 md:w-24 truncate">{entry.name}</p>
                                <p className="text-xs text-gray-500 mb-2">{entry.points} pts</p>
                                <div className={`${heights[i]} w-20 md:w-28 bg-gradient-to-t ${colors[i]} rounded-t-2xl flex items-start justify-center pt-4`}>
                                    <span className="text-2xl md:text-3xl">{entry.badge}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Full Table */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600">Rank</th>
                                    <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600">Name</th>
                                    <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600">Points</th>
                                    <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600">Streak</th>
                                    <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600">Quizzes</th>
                                    <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600">Badge</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaderboardData.map((entry, i) => (
                                    <motion.tr
                                        key={entry.rank}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.6 + i * 0.05 }}
                                        className={`border-b border-gray-50 hover:bg-saffron-50/50 transition ${entry.name === user?.name ? 'bg-saffron-50' : ''
                                            }`}
                                    >
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${entry.rank <= 3
                                                    ? 'bg-gradient-to-br from-saffron-400 to-saffron-600 text-white'
                                                    : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {entry.rank}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron-300 to-tricolor-green-400 flex items-center justify-center text-white font-semibold">
                                                    {entry.name.charAt(0)}
                                                </div>
                                                <span className="font-medium text-gray-800">{entry.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-center font-semibold text-gray-800">{entry.points.toLocaleString()}</td>
                                        <td className="py-4 px-6 text-center">
                                            <span className="inline-flex items-center gap-1 text-saffron-600 font-medium">
                                                <Flame size={14} /> {entry.streak}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-center text-gray-600">{entry.quizzes}</td>
                                        <td className="py-4 px-6 text-center text-xl">{entry.badge}</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
}

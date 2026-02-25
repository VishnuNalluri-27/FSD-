import { motion } from 'framer-motion';

export default function StatsCard({ icon: Icon, label, value, change, color = 'saffron', delay = 0 }) {
    const colorMap = {
        saffron: 'from-saffron-400 to-saffron-600',
        green: 'from-tricolor-green-400 to-tricolor-green-600',
        navy: 'from-navy-500 to-navy-700',
        purple: 'from-purple-400 to-purple-600',
        blue: 'from-blue-400 to-blue-600',
        red: 'from-red-400 to-red-600',
    };
    const bgMap = {
        saffron: 'bg-saffron-50',
        green: 'bg-tricolor-green-50',
        navy: 'bg-navy-50',
        purple: 'bg-purple-50',
        blue: 'bg-blue-50',
        red: 'bg-red-50',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay * 0.1, duration: 0.5 }}
            className="stat-card"
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-gray-500 font-medium">{label}</p>
                    <p className="text-3xl font-display font-bold text-gray-800 mt-1">{value}</p>
                    {change && (
                        <p className={`text-xs mt-2 font-medium ${change > 0 ? 'text-tricolor-green-600' : 'text-red-500'}`}>
                            {change > 0 ? '↑' : '↓'} {Math.abs(change)}% from last week
                        </p>
                    )}
                </div>
                <div className={`p-3 rounded-xl ${bgMap[color]}`}>
                    <div className={`bg-gradient-to-br ${colorMap[color]} p-2 rounded-lg`}>
                        {Icon && <Icon size={20} className="text-white" />}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

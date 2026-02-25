import { motion } from 'framer-motion';

export default function ProgressRing({ progress = 0, size = 120, stroke = 8, color = '#FF9933', label = '', sublabel = '' }) {
    const radius = (size - stroke) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} className="transform -rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="#f0f0f0"
                        strokeWidth={stroke}
                    />
                    <motion.circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth={stroke}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-display font-bold text-gray-800">{Math.round(progress)}%</span>
                </div>
            </div>
            {label && <p className="mt-2 text-sm font-semibold text-gray-700">{label}</p>}
            {sublabel && <p className="text-xs text-gray-500">{sublabel}</p>}
        </div>
    );
}

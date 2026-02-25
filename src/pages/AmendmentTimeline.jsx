import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { amendments } from '../data/constitutionData';

const tricolorBgs = [
    'bg-gradient-to-br from-saffron-100 via-saffron-50 to-white',
    'bg-gradient-to-br from-white via-gray-50 to-white',
    'bg-gradient-to-br from-tricolor-green-100 via-tricolor-green-50 to-white',
];

const tricolorAccents = [
    'border-l-saffron-500',
    'border-l-navy-500',
    'border-l-tricolor-green-500',
];

const dotColors = [
    'bg-saffron-500',
    'bg-navy-500',
    'bg-tricolor-green-500',
];

export default function AmendmentTimeline() {
    return (
        <PageTransition>
            <div className="space-y-6">
                {/* Header with tricolor gradient */}
                <div className="bg-gradient-to-r from-saffron-500 via-white to-tricolor-green-500 rounded-2xl p-8 shadow-lg">
                    <h1 className="text-3xl font-display font-bold text-gray-800 text-center">Amendment Timeline</h1>
                    <p className="text-gray-600 mt-1 text-center">Visual journey through the key amendments of the Indian Constitution</p>
                    <div className="flex justify-center gap-2 mt-3">
                        <span className="w-8 h-1 rounded-full bg-saffron-500" />
                        <span className="w-8 h-1 rounded-full bg-navy-500" />
                        <span className="w-8 h-1 rounded-full bg-tricolor-green-500" />
                    </div>
                </div>

                {/* Interactive Timeline */}
                <div className="relative">
                    {/* Center line with gradient */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-saffron-400 via-navy-500 to-tricolor-green-500 rounded-full" />

                    <div className="space-y-12">
                        {amendments.map((amendment, i) => {
                            const colorIndex = i % 3;
                            return (
                                <motion.div
                                    key={amendment.id}
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: '-50px' }}
                                    transition={{ duration: 0.6, delay: i * 0.1 }}
                                    className={`relative flex items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                        } flex-row`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10">
                                        <motion.div
                                            whileHover={{ scale: 1.4 }}
                                            className={`w-5 h-5 ${dotColors[colorIndex]} rounded-full border-4 border-white shadow-lg`}
                                        />
                                    </div>

                                    {/* Card */}
                                    <div className={`ml-12 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                        <motion.div
                                            whileHover={{ y: -5, scale: 1.02 }}
                                            className={`glass-card p-6 hover:shadow-card-hover transition-all duration-300 border-l-4 ${tricolorAccents[colorIndex]} ${tricolorBgs[colorIndex]}`}
                                        >
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className={`px-3 py-1.5 rounded-lg shadow-sm ${colorIndex === 0 ? 'bg-saffron-500 text-white' :
                                                        colorIndex === 1 ? 'bg-navy-500 text-white' :
                                                            'bg-tricolor-green-500 text-white'
                                                    }`}>
                                                    <span className="text-sm font-display font-bold">{amendment.year}</span>
                                                </div>
                                                <span className={`badge ${colorIndex === 0 ? 'bg-saffron-100 text-saffron-700' :
                                                        colorIndex === 1 ? 'badge-navy' :
                                                            'bg-tricolor-green-100 text-tricolor-green-700'
                                                    }`}>{amendment.number} Amendment</span>
                                            </div>
                                            <h3 className="text-lg font-display font-semibold text-gray-800 mb-2">{amendment.title}</h3>
                                            <p className="text-sm text-gray-600 leading-relaxed">{amendment.description}</p>
                                            <button className={`mt-3 text-sm font-medium flex items-center gap-1 hover:underline ${colorIndex === 0 ? 'text-saffron-600' :
                                                    colorIndex === 1 ? 'text-navy-600' :
                                                        'text-tricolor-green-600'
                                                }`}>
                                                Learn more <ChevronRight size={14} />
                                            </button>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Bottom tricolor bar */}
                    <div className="mt-12 flex justify-center">
                        <div className="flex rounded-full overflow-hidden shadow-md">
                            <div className="w-16 h-3 bg-saffron-500" />
                            <div className="w-16 h-3 bg-white border-y border-gray-200" />
                            <div className="w-16 h-3 bg-tricolor-green-500" />
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}

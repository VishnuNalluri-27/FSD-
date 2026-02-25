import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ChevronRight, ArrowLeft, Scale, AlertTriangle, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { scenarios as scenarioData } from '../data/quizData';

export default function Scenarios() {
    const [selectedScenario, setSelectedScenario] = useState(null);
    const [showGuidance, setShowGuidance] = useState(false);

    if (selectedScenario) {
        const s = selectedScenario;
        return (
            <PageTransition>
                <div className="max-w-3xl mx-auto space-y-6">
                    <button onClick={() => { setSelectedScenario(null); setShowGuidance(false); }}
                        className="text-sm text-saffron-600 font-medium flex items-center gap-1 hover:underline">
                        <ArrowLeft size={14} /> Back to Scenarios
                    </button>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-saffron-400 to-saffron-600 rounded-xl flex items-center justify-center">
                                <Shield size={24} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-display font-bold text-gray-800">{s.title}</h2>
                                <p className="text-sm text-gray-500">Know Your Rights Scenario</p>
                            </div>
                        </div>

                        {/* Situation */}
                        <div className="bg-saffron-50 rounded-xl p-6 mb-6">
                            <h3 className="font-display font-semibold text-gray-800 flex items-center gap-2 mb-3">
                                <AlertTriangle size={16} className="text-saffron-500" /> The Situation
                            </h3>
                            <p className="text-gray-700 leading-relaxed">{s.situation}</p>
                        </div>

                        {/* Relevant Rights */}
                        <div className="mb-6">
                            <h3 className="font-display font-semibold text-gray-800 flex items-center gap-2 mb-3">
                                <Scale size={16} className="text-navy-500" /> Your Constitutional Rights
                            </h3>
                            <div className="space-y-3">
                                {s.rights.map((right, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="flex items-start gap-3 p-4 bg-navy-50 rounded-xl"
                                    >
                                        <CheckCircle size={18} className="text-navy-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700 font-medium">{right}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Show Guidance */}
                        {!showGuidance ? (
                            <button onClick={() => setShowGuidance(true)}
                                className="btn-primary w-full flex items-center justify-center gap-2">
                                Show Constitutional Guidance <ChevronRight size={18} />
                            </button>
                        ) : (
                            <AnimatePresence>
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                                    <div className="bg-tricolor-green-50 rounded-xl p-6 mb-4">
                                        <h3 className="font-display font-semibold text-tricolor-green-700 mb-3">📖 Legal Guidance</h3>
                                        <p className="text-gray-700 leading-relaxed">{s.guidance}</p>
                                    </div>
                                    <div className="bg-blue-50 rounded-xl p-6">
                                        <h3 className="font-display font-semibold text-blue-700 mb-3">✅ Expected Outcome</h3>
                                        <p className="text-gray-700 leading-relaxed">{s.outcome}</p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        )}
                    </motion.div>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-display font-bold text-gray-800">Know Your Rights</h1>
                    <p className="text-gray-500 mt-1">Explore real-life scenarios to understand your constitutional rights in action</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {scenarioData.map((scenario, i) => (
                        <motion.div
                            key={scenario.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            onClick={() => setSelectedScenario(scenario)}
                            className="glass-card p-6 cursor-pointer hover:shadow-card-hover transition-all duration-300 group"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-saffron-400 to-saffron-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-glow-saffron transition">
                                    <Shield size={22} className="text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-display font-semibold text-gray-800 mb-1">{scenario.title}</h3>
                                    <p className="text-sm text-gray-500 mb-3">{scenario.description}</p>
                                    <div className="flex items-center gap-2">
                                        <span className="badge-navy text-xs">{scenario.rights.length} rights involved</span>
                                        <span className="text-xs text-saffron-600 font-medium ml-auto group-hover:underline flex items-center gap-1">
                                            Explore <ChevronRight size={12} />
                                        </span>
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

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { flashcards as flashcardData } from '../data/quizData';

export default function Flashcards() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [direction, setDirection] = useState(0);

    const card = flashcardData[currentIndex];

    const next = () => {
        setIsFlipped(false);
        setDirection(1);
        setTimeout(() => setCurrentIndex((currentIndex + 1) % flashcardData.length), 200);
    };

    const prev = () => {
        setIsFlipped(false);
        setDirection(-1);
        setTimeout(() => setCurrentIndex((currentIndex - 1 + flashcardData.length) % flashcardData.length), 200);
    };

    return (
        <PageTransition>
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-display font-bold text-gray-800">Flashcards</h1>
                    <p className="text-gray-500 mt-1">Quick revision of key constitutional concepts</p>
                    <p className="text-sm text-saffron-600 mt-2 font-medium">{currentIndex + 1} / {flashcardData.length}</p>
                </div>

                {/* Progress */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                        className="bg-gradient-to-r from-saffron-400 to-tricolor-green-500 h-2 rounded-full"
                        animate={{ width: `${((currentIndex + 1) / flashcardData.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                {/* Card */}
                <div className="flex justify-center py-8">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: direction * 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-lg perspective-1000"
                    >
                        <motion.div
                            onClick={() => setIsFlipped(!isFlipped)}
                            className="relative cursor-pointer"
                            style={{ transformStyle: 'preserve-3d' }}
                            animate={{ rotateY: isFlipped ? 180 : 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            {/* Front */}
                            <div
                                className="glass-card p-10 min-h-[280px] flex flex-col items-center justify-center text-center"
                                style={{ backfaceVisibility: 'hidden' }}
                            >
                                <div className="w-12 h-12 bg-gradient-to-br from-saffron-400 to-saffron-600 rounded-xl flex items-center justify-center mb-6">
                                    <span className="text-white text-xl">❓</span>
                                </div>
                                <h3 className="text-xl font-display font-semibold text-gray-800">{card.front}</h3>
                                <p className="text-sm text-gray-500 mt-4">Click to reveal answer</p>
                            </div>

                            {/* Back */}
                            <div
                                className="absolute inset-0 glass-card p-10 min-h-[280px] flex flex-col items-center justify-center text-center bg-gradient-to-br from-tricolor-green-50 to-saffron-50"
                                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                            >
                                <div className="w-12 h-12 bg-gradient-to-br from-tricolor-green-400 to-tricolor-green-600 rounded-xl flex items-center justify-center mb-6">
                                    <span className="text-white text-xl">💡</span>
                                </div>
                                <p className="text-gray-800 leading-relaxed">{card.back}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4">
                    <button onClick={prev} className="p-3 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition shadow-sm">
                        <ChevronLeft size={20} className="text-gray-600" />
                    </button>
                    <button onClick={() => setIsFlipped(!isFlipped)} className="px-6 py-3 rounded-xl bg-saffron-50 text-saffron-600 font-medium hover:bg-saffron-100 transition flex items-center gap-2">
                        <RotateCcw size={16} /> Flip
                    </button>
                    <button onClick={next} className="p-3 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition shadow-sm">
                        <ChevronRight size={20} className="text-gray-600" />
                    </button>
                </div>

                {/* Card thumbnails */}
                <div className="flex justify-center gap-2 flex-wrap">
                    {flashcardData.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => { setCurrentIndex(i); setIsFlipped(false); }}
                            className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${i === currentIndex
                                    ? 'bg-saffron-500 text-white shadow-md'
                                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>
        </PageTransition>
    );
}

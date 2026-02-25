import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { quizzes } from '../data/quizData';

// Fisher-Yates shuffle for randomizing questions and options
function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function shuffleQuiz(quiz) {
    const shuffledQuestions = shuffleArray(quiz.questions).map((q) => {
        // Shuffle options while keeping track of correct answer
        const correctOption = q.options[q.correct];
        const shuffledOptions = shuffleArray(q.options);
        const newCorrectIndex = shuffledOptions.indexOf(correctOption);
        return { ...q, options: shuffledOptions, correct: newCorrectIndex };
    });
    return { ...quiz, questions: shuffledQuestions };
}

export default function Quizzes() {
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [quizComplete, setQuizComplete] = useState(false);

    const startQuiz = (quiz) => {
        setSelectedQuiz(shuffleQuiz(quiz));
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
        setAnswers([]);
        setQuizComplete(false);
    };

    const handleAnswer = (index) => {
        if (showResult) return;
        setSelectedAnswer(index);
        setShowResult(true);
        const isCorrect = index === selectedQuiz.questions[currentQuestion].correct;
        if (isCorrect) setScore(s => s + 1);
        setAnswers(prev => [...prev, { questionId: currentQuestion, selected: index, correct: isCorrect }]);
    };

    const nextQuestion = () => {
        if (currentQuestion < selectedQuiz.questions.length - 1) {
            setCurrentQuestion(c => c + 1);
            setSelectedAnswer(null);
            setShowResult(false);
        } else {
            setQuizComplete(true);
        }
    };

    const resetQuiz = () => {
        setSelectedQuiz(null);
        setQuizComplete(false);
    };

    if (quizComplete) {
        const percentage = Math.round((score / selectedQuiz.questions.length) * 100);
        return (
            <PageTransition>
                <div className="max-w-lg mx-auto text-center py-12">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }} className="mb-8">
                        <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center ${percentage >= 60 ? 'bg-tricolor-green-100' : 'bg-saffron-100'}`}>
                            <Trophy size={48} className={percentage >= 60 ? 'text-tricolor-green-500' : 'text-saffron-500'} />
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">
                            {percentage >= 80 ? 'Excellent! 🎉' : percentage >= 60 ? 'Great Job! 👏' : 'Keep Learning! 💪'}
                        </h2>
                        <p className="text-gray-500 mb-6">You scored {score} out of {selectedQuiz.questions.length}</p>
                        <div className="text-6xl font-display font-bold text-gradient-tricolor mb-8">{percentage}%</div>
                        <div className="flex gap-4 justify-center">
                            <button onClick={() => startQuiz(selectedQuiz)} className="btn-primary flex items-center gap-2"><RotateCcw size={18} /> Retry</button>
                            <button onClick={resetQuiz} className="btn-outline">All Quizzes</button>
                        </div>
                    </motion.div>
                </div>
            </PageTransition>
        );
    }

    if (selectedQuiz) {
        const q = selectedQuiz.questions[currentQuestion];
        return (
            <PageTransition>
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-xl font-display font-semibold text-gray-800">{selectedQuiz.title}</h2>
                            <p className="text-sm text-gray-500">Question {currentQuestion + 1} of {selectedQuiz.questions.length}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-saffron-600">Score: {score}</span>
                            <button onClick={resetQuiz} className="text-sm text-gray-500 hover:text-gray-700">✕ Exit</button>
                        </div>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
                        <motion.div
                            className="bg-gradient-to-r from-saffron-400 to-tricolor-green-500 h-2 rounded-full"
                            animate={{ width: `${((currentQuestion + 1) / selectedQuiz.questions.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>

                    <motion.div key={currentQuestion} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-8">
                        <h3 className="text-xl font-display font-semibold text-gray-800 mb-6">{q.question}</h3>
                        <div className="space-y-3">
                            {q.options.map((option, i) => (
                                <motion.button
                                    key={i}
                                    whileHover={!showResult ? { scale: 1.01 } : {}}
                                    whileTap={!showResult ? { scale: 0.99 } : {}}
                                    onClick={() => handleAnswer(i)}
                                    disabled={showResult}
                                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${showResult
                                        ? i === q.correct
                                            ? 'border-tricolor-green-500 bg-tricolor-green-50'
                                            : i === selectedAnswer
                                                ? 'border-red-400 bg-red-50'
                                                : 'border-gray-200 bg-gray-50 opacity-60'
                                        : selectedAnswer === i
                                            ? 'border-saffron-400 bg-saffron-50'
                                            : 'border-gray-200 hover:border-saffron-300 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold ${showResult
                                            ? i === q.correct ? 'bg-tricolor-green-500 text-white' : i === selectedAnswer ? 'bg-red-400 text-white' : 'bg-gray-200 text-gray-500'
                                            : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {showResult && i === q.correct ? <CheckCircle size={16} /> : showResult && i === selectedAnswer ? <XCircle size={16} /> : String.fromCharCode(65 + i)}
                                        </div>
                                        <span className="font-medium text-gray-800">{option}</span>
                                    </div>
                                </motion.button>
                            ))}
                        </div>

                        <AnimatePresence>
                            {showResult && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`mt-6 p-4 rounded-xl ${selectedAnswer === q.correct ? 'bg-tricolor-green-50 border border-tricolor-green-200' : 'bg-saffron-50 border border-saffron-200'}`}
                                >
                                    <p className="text-sm font-medium text-gray-700">💡 {q.explanation}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {showResult && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex justify-end">
                                <button onClick={nextQuestion} className="btn-primary flex items-center gap-2">
                                    {currentQuestion < selectedQuiz.questions.length - 1 ? <>Next <ArrowRight size={18} /></> : 'View Results'}
                                </button>
                            </motion.div>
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
                    <h1 className="text-3xl font-display font-bold text-gray-800">Interactive Quizzes</h1>
                    <p className="text-gray-500 mt-1">Test your knowledge of the Indian Constitution</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map((quiz, i) => (
                        <motion.div
                            key={quiz.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass-card p-6 cursor-pointer hover:shadow-card-hover transition-all duration-300"
                            onClick={() => startQuiz(quiz)}
                        >
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron-400 to-saffron-600 flex items-center justify-center mb-4">
                                <HelpCircle size={24} className="text-white" />
                            </div>
                            <h3 className="text-lg font-display font-semibold text-gray-800 mb-2">{quiz.title}</h3>
                            <p className="text-sm text-gray-500 mb-4">{quiz.description}</p>
                            <div className="flex items-center justify-between">
                                <span className={`badge ${quiz.difficulty === 'Easy' ? 'bg-tricolor-green-100 text-tricolor-green-700' : 'bg-saffron-100 text-saffron-700'}`}>
                                    {quiz.difficulty}
                                </span>
                                <span className="text-sm text-gray-500">{quiz.questions.length} questions</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </PageTransition>
    );
}

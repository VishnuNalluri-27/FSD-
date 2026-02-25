import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, BookOpen, ArrowRight, Shield, GraduationCap, Users, Scale } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const roles = [
    { value: 'citizen', label: 'Citizen', icon: Users, description: 'Explore & learn about the Constitution', color: 'from-tricolor-green-400 to-tricolor-green-600' },
    { value: 'educator', label: 'Educator', icon: GraduationCap, description: 'Create lessons & teach', color: 'from-blue-400 to-blue-600' },
    { value: 'legal', label: 'Legal Expert', icon: Scale, description: 'Provide legal insights & guidance', color: 'from-purple-400 to-purple-600' },
    { value: 'admin', label: 'Admin', icon: Shield, description: 'Manage platform & users', color: 'from-red-400 to-red-600' },
];

export default function Signup() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleRoleSelect = (role) => {
        setFormData({ ...formData, role });
        setStep(2);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        setTimeout(() => {
            const result = signup(formData.name, formData.email, formData.password, formData.role);
            if (result.success) {
                navigate('/app');
            } else {
                setError(result.message);
            }
            setLoading(false);
        }, 800);
    };

    return (
        <div className="min-h-screen flex">
            {/* Left: Decorative */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-tricolor-green-500 via-tricolor-green-400 to-saffron-500" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJWMGgydjM0em0tNCAwSDBoMnYzNGgtMnptLTQgMEgyNHYtMmgydjJ6bS00IDBoLTJ2LTJoMnYyem0tNCAwSDE4di0yaDJ2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
                <div className="relative z-10 flex flex-col justify-center items-center w-full p-12">
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="text-center">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                            <BookOpen size={36} className="text-white" />
                        </div>
                        <h1 className="text-4xl font-display font-bold text-white mb-4">Join the Movement</h1>
                        <p className="text-lg text-white/90 max-w-md">
                            Be part of India's largest constitutional awareness platform. Learn, teach, and empower.
                        </p>
                        <div className="mt-12 space-y-4 text-left max-w-sm">
                            {['Interactive learning modules', 'Daily constitutional facts', 'Gamified quizzes & badges', 'Expert insights & discussions'].map((f, i) => (
                                <motion.div
                                    key={f}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + i * 0.15 }}
                                    className="flex items-center gap-3 text-white/90"
                                >
                                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs">✓</div>
                                    <span>{f}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
                    <div className="lg:hidden flex items-center gap-2 mb-8">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-saffron-500 to-tricolor-green-500 flex items-center justify-center">
                            <BookOpen size={20} className="text-white" />
                        </div>
                        <span className="font-display font-bold text-xl text-gradient-tricolor">Constitution Connect</span>
                    </div>

                    {step === 1 ? (
                        <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <h2 className="text-3xl font-display font-bold text-gray-800">Choose Your Role</h2>
                            <p className="text-gray-500 mt-2 mb-8">Select how you'd like to participate</p>
                            <div className="grid grid-cols-1 gap-4">
                                {roles.map((role, i) => (
                                    <motion.button
                                        key={role.value}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => handleRoleSelect(role.value)}
                                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left
                      ${formData.role === role.value
                                                ? 'border-saffron-400 bg-saffron-50 shadow-glow-saffron'
                                                : 'border-gray-200 hover:border-saffron-300 hover:bg-gray-50'}`}
                                    >
                                        <div className={`p-3 rounded-xl bg-gradient-to-br ${role.color}`}>
                                            <role.icon size={24} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">{role.label}</p>
                                            <p className="text-sm text-gray-500">{role.description}</p>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                            <p className="text-center mt-8 text-gray-500">
                                Already have an account?{' '}
                                <Link to="/login" className="text-saffron-600 font-semibold hover:underline">Sign in</Link>
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <button onClick={() => setStep(1)} className="text-sm text-saffron-600 font-medium mb-4 hover:underline">
                                ← Back to role selection
                            </button>
                            <h2 className="text-3xl font-display font-bold text-gray-800">Create Account</h2>
                            <p className="text-gray-500 mt-2 mb-8">
                                Signing up as <span className="font-semibold text-saffron-600">{roles.find(r => r.value === formData.role)?.label}</span>
                            </p>

                            {error && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                                    {error}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <div className="relative">
                                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your full name" className="input-field pl-12" required />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                    <div className="relative">
                                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="you@example.com" className="input-field pl-12" required />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                                    <div className="relative">
                                        <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input type={showPassword ? 'text' : 'password'} value={formData.password}
                                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                                            placeholder="Create a strong password" className="input-field pl-12 pr-12" required minLength={6} />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                                <button type="submit" disabled={loading} className="btn-secondary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                                    {loading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>Create Account <ArrowRight size={18} /></>
                                    )}
                                </button>
                            </form>
                            <p className="text-center mt-8 text-gray-500">
                                Already have an account?{' '}
                                <Link to="/login" className="text-saffron-600 font-semibold hover:underline">Sign in</Link>
                            </p>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

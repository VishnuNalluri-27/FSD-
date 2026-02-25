import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AnimatePresence } from 'framer-motion';
import DashboardLayout from './layouts/DashboardLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/admin/AdminDashboard';
import EducatorDashboard from './pages/educator/EducatorDashboard';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import LegalDashboard from './pages/legal/LegalDashboard';
import ConstitutionExplorer from './pages/ConstitutionExplorer';
import Quizzes from './pages/Quizzes';
import Leaderboard from './pages/Leaderboard';
import Discussions from './pages/Discussions';
import Profile from './pages/Profile';
import AIAssistant from './pages/AIAssistant';
import AmendmentTimeline from './pages/AmendmentTimeline';
import Scenarios from './pages/Scenarios';
import CursorTrail from './components/CursorTrail';

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron-500"></div></div>;
    if (!user) return <Navigate to="/login" />;
    return children;
}

function RoleDashboard() {
    const { user } = useAuth();
    switch (user?.role) {
        case 'admin': return <AdminDashboard />;
        case 'educator': return <EducatorDashboard />;
        case 'citizen': return <CitizenDashboard />;
        case 'legal': return <LegalDashboard />;
        default: return <CitizenDashboard />;
    }
}

function AppRoutes() {
    return (
        <AnimatePresence mode="wait">
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/app" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                    <Route index element={<RoleDashboard />} />
                    <Route path="explorer" element={<ConstitutionExplorer />} />
                    <Route path="quizzes" element={<Quizzes />} />
                    <Route path="leaderboard" element={<Leaderboard />} />
                    <Route path="discussions" element={<Discussions />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="ai-assistant" element={<AIAssistant />} />
                    <Route path="amendments" element={<AmendmentTimeline />} />
                    <Route path="scenarios" element={<Scenarios />} />
                </Route>
            </Routes>
        </AnimatePresence>
    );
}

export default function App() {
    return (
        <Router>
            <AuthProvider>
                <CursorTrail />
                <AppRoutes />
            </AuthProvider>
        </Router>
    );
}

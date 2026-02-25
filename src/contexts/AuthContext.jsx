import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('cc_user');
        if (stored) {
            setUser(JSON.parse(stored));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
        const found = users.find(u => u.email === email);
        if (!found) return { success: false, message: 'User not found. Please sign up first.' };
        if (found.password !== password) return { success: false, message: 'Incorrect password.' };
        const userData = { ...found };
        delete userData.password;
        setUser(userData);
        localStorage.setItem('cc_user', JSON.stringify(userData));
        return { success: true };
    };

    const signup = (name, email, password, role) => {
        const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered.' };
        }
        const newUser = {
            id: Date.now(),
            name,
            email,
            role,
            password,
            avatar: null,
            streak: 0,
            points: 0,
            quizzesCompleted: 0,
            articlesRead: 0,
            joinedDate: new Date().toISOString().split('T')[0],
            bookmarks: [],
            achievements: [],
            timeSpent: 0,
        };
        users.push(newUser);
        localStorage.setItem('cc_users', JSON.stringify(users));
        const userData = { ...newUser };
        delete userData.password;
        setUser(userData);
        localStorage.setItem('cc_user', JSON.stringify(userData));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('cc_user');
    };

    const updateProfile = (updates) => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('cc_user', JSON.stringify(updatedUser));
        const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
        const idx = users.findIndex(u => u.id === user.id);
        if (idx !== -1) {
            users[idx] = { ...users[idx], ...updates };
            localStorage.setItem('cc_users', JSON.stringify(users));
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};

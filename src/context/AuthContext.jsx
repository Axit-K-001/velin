import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('velin_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password) => {
        // Simulate login
        // In a real app, validate against backend
        const mockUser = {
            name: email.split('@')[0],
            email,
            id: Date.now()
        };
        setUser(mockUser);
        localStorage.setItem('velin_user', JSON.stringify(mockUser));
        return true;
    };

    const signup = (name, email, password) => {
        // Simulate signup
        const newUser = { name, email, id: Date.now() };
        setUser(newUser);
        localStorage.setItem('velin_user', JSON.stringify(newUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('velin_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

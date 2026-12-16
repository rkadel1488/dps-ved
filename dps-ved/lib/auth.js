'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
// Firebase auth — will be used when Firebase project is connected
// import { auth } from './firebase';
// import { onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';

const AuthContext = createContext(null);

// Demo users for development
const DEMO_USERS = {
  'admin@dps.edu': { password: 'admin123', role: 'admin', name: 'Admin User', avatar: 'AU' },
  'teacher@dps.edu': { password: 'teacher123', role: 'teacher', name: 'Ramesh Sharma', avatar: 'RS' },
  'parent@dps.edu': { password: 'parent123', role: 'parent', name: 'Sita Devi', avatar: 'SD' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('dps_ved_user');
      if (savedUser) {
        try {
          return JSON.parse(savedUser);
        } catch {
          localStorage.removeItem('dps_ved_user');
        }
      }
    }
    return null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 0);
  }, []);

  const signIn = useCallback(async (email, password) => {
    // Demo login for development
    const normalizedEmail = email.toLowerCase().trim();
    const demoUser = DEMO_USERS[normalizedEmail];

    if (demoUser && demoUser.password === password) {
      const userData = {
        uid: `demo-${normalizedEmail.split('@')[0]}`,
        email: normalizedEmail,
        name: demoUser.name,
        role: demoUser.role,
        avatar: demoUser.avatar,
        schoolName: 'Delhi Public School',
        schoolShort: 'DPS',
      };
      setUser(userData);
      localStorage.setItem('dps_ved_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return { success: false, error: 'Invalid email or password' };
  }, []);

  const signOut = useCallback(async () => {
    setUser(null);
    localStorage.removeItem('dps_ved_user');
  }, []);

  const value = {
    user,
    loading,
    signIn,
    signOut,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;

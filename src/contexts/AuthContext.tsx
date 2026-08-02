import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  login: (fullName: string, email: string, rememberMe: boolean) => void;
  updateTargetRole: (role: string) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  updateAvatarUrl: (avatarUrl: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const STORAGE_KEY = 'ai_interview_user_profile';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse saved user profile', e);
    }
    // Default profile for creator Haritha Maddali
    return {
      id: 'usr_haritha_01',
      fullName: 'Haritha Maddali',
      email: 'saiharitha29maddali@gmail.com',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      targetRole: 'AI/ML Engineer',
      createdAt: new Date().toISOString(),
      rememberMe: true
    };
  });

  useEffect(() => {
    if (user && user.rememberMe) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = (fullName: string, email: string, rememberMe: boolean) => {
    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      fullName,
      email,
      targetRole: user?.targetRole || 'Software Engineer',
      createdAt: new Date().toISOString(),
      rememberMe
    };
    setUser(newUser);
  };

  const updateTargetRole = (role: string) => {
    if (user) {
      setUser({ ...user, targetRole: role });
    }
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...data });
    } else {
      setUser({
        id: `usr_${Date.now()}`,
        fullName: data.fullName || 'Haritha Maddali',
        email: data.email || 'saiharitha29maddali@gmail.com',
        avatarUrl: data.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        targetRole: data.targetRole || 'AI/ML Engineer',
        createdAt: new Date().toISOString(),
        rememberMe: true
      });
    }
  };

  const updateAvatarUrl = (avatarUrl: string) => {
    if (user) {
      setUser({ ...user, avatarUrl });
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        updateTargetRole,
        updateProfile,
        updateAvatarUrl,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

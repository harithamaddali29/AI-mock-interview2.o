import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { InterviewProvider } from './contexts/InterviewContext';
import { Navbar } from './components/Navbar';
import { SocialFloatingBar } from './components/SocialFloatingBar';
import { Login } from './pages/Login';
import { Onboarding } from './pages/Onboarding';
import { InterviewScreen } from './pages/InterviewScreen';
import { Dashboard } from './pages/Dashboard';
import { FeedbackScreen } from './pages/FeedbackScreen';

// Guard component to enforce authenticated user state
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-stone-50/60 text-slate-900 font-sans antialiased flex flex-col selection:bg-blue-500/20 selection:text-blue-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />}
          />
          <Route path="/login" element={<Login />} />
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <Onboarding />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interview"
            element={
              <ProtectedRoute>
                <InterviewScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <FeedbackScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />}
          />
        </Routes>
      </main>
      <SocialFloatingBar />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <Router>
          <AppContent />
        </Router>
      </InterviewProvider>
    </AuthProvider>
  );
}

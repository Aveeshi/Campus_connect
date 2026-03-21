import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Lazy loading pages can be done later, simple imports for now
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Core Application Component


import React from 'react';
// A simple protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return <>{children}</>;
};

// Placeholder Dashboard for after login
const DashboardPlaceholder = () => {
  const { logout } = useAuth();
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1 className="auth-title">Welcome to CampusConnect!</h1>
      <p style={{ marginBottom: '2rem' }} className="auth-subtitle">You are successfully logged in.</p>
      <button onClick={logout} className="btn-primary" style={{ maxWidth: '200px', margin: '0 auto' }}>Logout</button>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardPlaceholder />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

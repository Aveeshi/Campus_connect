import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import React from 'react';

// Page Imports
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Store from './pages/Store';
import PendingApproval from './pages/PendingApproval';
import AdminDashboard from './pages/AdminDashboard';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Exchange from './pages/Exchange';
import Chat from './pages/Chat';
import Market from './pages/Market';
import LostFound from './pages/LostFound';
import Earn from './pages/Earn';
import Mentor from './pages/Mentor';
import ProjectDashboard from './pages/ProjectDashboard';

// A more advanced protected route component
const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ children, adminOnly }) => {
  const { isAuthenticated, status, role } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  // If role is ADMIN, they bypass the pending check and can go anywhere
  if (role === 'ADMIN') {
    return <>{children}</>;
  }

  // Handle students based on their status
  if (status === 'PENDING') {
    // If pending, they can ONLY visit /pending
    if (window.location.pathname !== '/pending') {
      return <Navigate to="/pending" replace />;
    }
  } else if (status === 'REJECTED') {
    // We could add a Rejected page, but for now just send back to login or show message
    return <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <h2 className="auth-title">Account Rejected</h2>
        <p className="auth-subtitle">Your account was not approved by the campus admin. Please contact support if you think this is a mistake.</p>
        <button className="btn-secondary" onClick={() => window.location.href='/login'}>Back to Login</button>
      </div>
    </div>;
  } else if (status === 'APPROVED') {
    // If approved and trying to access pending page, go to dashboard
    if (window.location.pathname === '/pending') {
      return <Navigate to="/dashboard" replace />;
    }
  }

  // Role-based access control
  if (adminOnly && role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

// A generic placeholder for upcoming features
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="app-container" style={{ padding: '4rem', textAlign: 'center', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1e293b', marginBottom: '1rem' }}>{title}</h1>
    <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '2rem' }}>This feature is currently under active development. We'll be adding the logic here soon once confirmed!</p>
    <button className="btn-primary" onClick={() => window.history.back()}>Return to Dashboard</button>
  </div>
);

// Intelligent Root Redirect based on Role
const RootRedirect = () => {
  const { role, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role === 'ADMIN') return <Navigate to="/admin" replace />;
  return <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><PlaceholderPage title="Notifications" /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><PlaceholderPage title="Activity History" /></ProtectedRoute>} />
          <Route path="/earn" element={<ProtectedRoute><Earn /></ProtectedRoute>} />
          <Route path="/exchange" element={<ProtectedRoute><Exchange /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/mentor" element={<ProtectedRoute><Mentor /></ProtectedRoute>} />
          <Route path="/project-dashboard" element={<ProtectedRoute><ProjectDashboard /></ProtectedRoute>} />
          <Route path="/market" element={<ProtectedRoute><Market /></ProtectedRoute>} />
          <Route path="/lostfound" element={<ProtectedRoute><LostFound /></ProtectedRoute>} />
          <Route path="/store" element={<ProtectedRoute><Store /></ProtectedRoute>} />
          <Route path="/pending" element={<ProtectedRoute><PendingApproval /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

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

// Placeholder Dashboard for after login
const DashboardPlaceholder = () => {
  const { logout, role } = useAuth();
  return (
    <div className="app-container" style={{ padding: '2rem', textAlign: 'center' }}>
      <h1 className="auth-title">Welcome to CampusConnect!</h1>
      <p style={{ marginBottom: '2rem' }} className="auth-subtitle">You are successfully logged in.</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', maxWidth: '600px', margin: '0 auto' }}>
        {role === 'ADMIN' && (
          <button onClick={() => window.location.href='/admin'} className="btn-primary" style={{ flex: 1 }}>Admin Portal</button>
        )}
        <button onClick={() => window.location.href='/store'} className="btn-primary" style={{ flex: 1 }}>Karma Store</button>
        <button onClick={logout} className="btn-secondary" style={{ flex: 1 }}>Logout</button>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPlaceholder /></ProtectedRoute>} />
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

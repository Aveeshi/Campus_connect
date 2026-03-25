import React from 'react';
import { LogOut, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

const PendingApproval: React.FC = () => {
  const { logout } = useAuth();

  return (
    <AuthLayout 
      heading="Hang Tight." 
      subheading="Your account is being verified by our campus moderators to ensure a safe community."
    >
      <div className="auth-card wide">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="status-icon-pending">
            <Clock size={32} />
          </div>
          <h2 className="auth-title">Approval Pending</h2>
          <p className="auth-subtitle">We're verifying your student credentials</p>
        </div>

        <div className="auth-footer" style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={logout} className="btn-logout">
            <LogOut size={18} /> Sign Out
          </button>
          <div style={{ fontSize: '0.875rem', color: '#64748b', fontStyle: 'italic' }}>
            Usually approved within 2-4 hours
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default PendingApproval;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSent(true);
    }
  };

  return (
    <AuthLayout 
      heading="Reset Password." 
      subheading="Don't worry, it happens. Enter your email and we'll send you a securely encrypted reset link."
    >
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Forgot Password</h2>
          <p className="auth-subtitle">Retrieve access to your account</p>
        </div>

        {!isSent ? (
          <form onSubmit={handleReset}>
            <div className="form-group">
              <label htmlFor="reset-email">Your Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="reset-email"
                  type="email"
                  required
                  className="form-input"
                  placeholder="student@college.edu"
                  style={{ paddingLeft: '2.5rem' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
              </div>
            </div>

            <button type="submit" className="btn-primary">
              Send Reset Link <ArrowRight size={20} />
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>Email Sent!</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Check your inbox carefully. If an account is associated with {email}, you'll receive a password reset link shortly.</p>
          </div>
        )}

        <div className="auth-footer" style={{ marginTop: '2rem' }}>
          Remembered your password? <Link to="/login" className="auth-link">Back to Login</Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;

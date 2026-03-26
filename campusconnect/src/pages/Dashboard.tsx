import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  User, Store, Bell, History, Coins, Repeat, Users, ShoppingBag, 
  Search, Shield, LogOut, CheckCircle, Clock, AlertCircle
} from 'lucide-react';
import '../styles/index.css';

interface NotificationDTO {
  id: number;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

interface TaskDTO {
  id: number;
  title: string;
  description: string;
  status: string;
  posterName: string;
  performerName: string | null;
  createdAt: string;
}

const Dashboard = () => {
  const { karmaPoints, name, logout, role, token } = useAuth();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [notifications, setNotifications] = useState<NotificationDTO[]>([]);
  const [taskHistory, setTaskHistory] = useState<TaskDTO[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const notifRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token]);

  useEffect(() => {
    // Close dropdowns on outside click
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (historyRef.current && !historyRef.current.contains(event.target as Node)) {
        setShowHistory(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchData = async () => {
    try {
      const [notifRes, histRes] = await Promise.all([
        fetch('http://localhost:8081/api/user/me/notifications', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('http://localhost:8081/api/user/me/history', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);
      
      if (notifRes.ok) {
        const data: NotificationDTO[] = await notifRes.json();
        setNotifications(data);
        setUnreadCount(data.filter(n => !n.isRead).length);
      }
      if (histRes.ok) {
        setTaskHistory(await histRes.json());
      }
    } catch (err) {
      console.error("Failed to fetch dashboard active data", err);
    }
  };

  const handleOpenNotifications = async () => {
    setShowNotifications(!showNotifications);
    setShowHistory(false);
    if (!showNotifications && unreadCount > 0) {
      // Mark as read immediately on open
      try {
        await fetch('http://localhost:8081/api/user/me/notifications/read', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setUnreadCount(0);
        setNotifications(notifications.map(n => ({...n, isRead: true})));
      } catch (err) { }
    }
  };

  const handleOpenHistory = () => {
    setShowHistory(!showHistory);
    setShowNotifications(false);
  };

  const features = [
    {
      id: 'earn',
      title: 'Earn',
      description: 'Complete tasks to earn Money for the community.',
      icon: <Coins size={32} color="#10b981" />,
      path: '/earn',
      borderColor: '#10b981',
      bgColor: '#dcfce7'
    },
    {
      id: 'exchange',
      title: 'Exchange',
      description: 'Swap items or academic favors seamlessly.',
      icon: <Repeat size={32} color="#3b82f6" />,
      path: '/exchange',
      borderColor: '#3b82f6',
      bgColor: '#dbeafe'
    },
    {
      id: 'mentor',
      title: 'Mentor Collab',
      description: 'Connect with seniors and alumni for guidance.',
      icon: <Users size={32} color="#8b5cf6" />,
      path: '/mentor',
      borderColor: '#8b5cf6',
      bgColor: '#ede9fe'
    },
    {
      id: 'market',
      title: 'Second Hand Market Place',
      description: 'Buy and sell gently used campus essentials.',
      icon: <ShoppingBag size={32} color="#f59e0b" />,
      path: '/market',
      borderColor: '#f59e0b',
      bgColor: '#fef3c7'
    },
    {
      id: 'lostfound',
      title: 'Lost & Found',
      description: 'Report lost items or help return found ones.',
      icon: <Search size={32} color="#ef4444" />,
      path: '/lostfound',
      borderColor: '#ef4444',
      bgColor: '#fee2e2'
    }
  ];

  return (
    <div className="app-container" style={{ minHeight: '100vh', background: '#f8fafc', padding: 0 }}>
      {/* Top Header */}
      <header style={{
        background: 'white',
        borderBottom: '1px solid #e2e8f0',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        {/* Profile Icon Left */}
        <div 
          onClick={() => navigate('/profile')}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            cursor: 'pointer',
            padding: '0.5rem',
            borderRadius: '12px',
            transition: 'background 0.2s'
          }}
          className="header-profile-btn"
        >
          <div style={{
            background: '#e0e7ff',
            color: '#4f46e5',
            padding: '0.5rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User size={24} />
          </div>
          <span style={{ fontWeight: 600, color: '#334155' }}>{name?.split(' ')[0] || 'Profile'}</span>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          
          {role === 'ADMIN' && (
            <button 
              onClick={() => navigate('/admin')}
              style={{
                background: '#4f46e5',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
              onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
            >
              <Shield size={18} /> Admin Portal
            </button>
          )}

          <div style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            fontWeight: 800,
            padding: '0.5rem 1.25rem',
            borderRadius: '24px',
            boxShadow: '0 4px 6px rgba(245, 158, 11, 0.2)',
            fontSize: '1.1rem',
            letterSpacing: '0.05em'
          }}>
            {karmaPoints} KP
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', position: 'relative' }}>
            <button title="Store" className="icon-btn" onClick={() => navigate('/store')}>
              <Store size={22} color="#64748b" />
            </button>

            {/* Notifications Button */}
            <div ref={notifRef} style={{ position: 'relative' }}>
              <button title="Notifications" className="icon-btn" onClick={handleOpenNotifications}>
                <Bell size={22} color="#64748b" />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute', top: -2, right: -2, background: '#ef4444', color: 'white', 
                    fontSize: '0.7rem', fontWeight: 800, width: '18px', height: '18px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {/* Notifications Dropdown */}
              {showNotifications && (
                <div style={{
                  position: 'absolute', top: '120%', right: 0, width: '350px', 
                  background: 'white', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  border: '1px solid #e2e8f0', overflow: 'hidden', zIndex: 100
                }}>
                  <div style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                    <h3 style={{ margin: 0, fontWeight: 700, color: '#1e293b', fontSize: '1.1rem' }}>Notifications</h3>
                  </div>
                  <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    {notifications.length === 0 ? (
                      <div style={{ padding: '3rem 2rem', textAlign: 'center', color: '#94a3b8' }}>
                        <Bell size={40} style={{ opacity: 0.2, margin: '0 auto 1rem auto' }} />
                        <h4 style={{ margin: '0 0 0.5rem 0', color: '#64748b' }}>All Caught Up!</h4>
                        <p style={{ margin: 0, fontSize: '0.9rem' }}>You have no current notifications.</p>
                      </div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} style={{ 
                          padding: '1rem', borderBottom: '1px solid #f1f5f9', 
                          background: n.isRead ? 'white' : '#f0fdf4',
                          display: 'flex', gap: '1rem', alignItems: 'flex-start'
                        }}>
                          {n.type === 'APPROVAL' ? <CheckCircle size={20} color="#10b981" style={{ marginTop: '0.2rem' }} /> :
                           n.type === 'SYSTEM' ? <AlertCircle size={20} color="#3b82f6" style={{ marginTop: '0.2rem' }} /> :
                           <Bell size={20} color="#f59e0b" style={{ marginTop: '0.2rem' }} />}
                          <div>
                            <p style={{ margin: '0 0 0.25rem 0', color: '#334155', fontSize: '0.95rem', lineHeight: 1.4 }}>
                              {n.message}
                            </p>
                            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                              {new Date(n.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* History Button */}
            <div ref={historyRef} style={{ position: 'relative' }}>
              <button title="History" className="icon-btn" onClick={handleOpenHistory}>
                <History size={22} color="#64748b" />
              </button>

              {/* History Dropdown */}
              {showHistory && (
                <div style={{
                  position: 'absolute', top: '120%', right: 0, width: '380px', 
                  background: 'white', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  border: '1px solid #e2e8f0', overflow: 'hidden', zIndex: 100
                }}>
                  <div style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                    <h3 style={{ margin: 0, fontWeight: 700, color: '#1e293b', fontSize: '1.1rem' }}>My Activity History</h3>
                  </div>
                  <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    {taskHistory.length === 0 ? (
                      <div style={{ padding: '3rem 2rem', textAlign: 'center', color: '#94a3b8' }}>
                        <Clock size={40} style={{ opacity: 0.2, margin: '0 auto 1rem auto' }} />
                        <h4 style={{ margin: '0 0 0.5rem 0', color: '#64748b' }}>No Activity Yet</h4>
                        <p style={{ margin: 0, fontSize: '0.9rem' }}>Tasks you post or perform will appear here.</p>
                      </div>
                    ) : (
                      taskHistory.map(task => (
                        <div key={task.id} style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <strong style={{ color: '#1e293b' }}>{task.title}</strong>
                            <span className={`status-pill ${task.status.toLowerCase()}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                              {task.status}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                            {task.posterName === name ? (
                              <span>Posted by you • {task.performerName ? `Performed by ${task.performerName}` : 'Waiting for performer'}</span>
                            ) : (
                              <span>Performed by you • Posted by ${task.posterName}</span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div style={{ width: '1px', height: '24px', background: '#e2e8f0', margin: '0 0.25rem' }} />
            <button title="Log Out" className="icon-btn" onClick={logout} style={{ color: '#ef4444' }}>
              <LogOut size={22} color="#ef4444" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 800, 
          color: '#1e293b', 
          marginBottom: '0.5rem',
          letterSpacing: '-0.02em'
        }}>
          CampusConnect
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '3rem' }}>
          Explore features, engage with peers, and build your campus reputation.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {features.map((feature) => (
            <div 
              key={feature.id}
              onClick={() => navigate(feature.path)}
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '2rem',
                cursor: 'pointer',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                borderBottom: `6px solid ${feature.borderColor}`,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
              className="feature-card-hover"
            >
              <div style={{
                background: feature.bgColor,
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                {feature.icon}
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.75rem' }}>
                {feature.title}
              </h2>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      <style>{`
        .icon-btn {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .icon-btn:hover {
          background: #f1f5f9;
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        .header-profile-btn:hover {
          background: #f1f5f9 !important;
        }
        .feature-card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

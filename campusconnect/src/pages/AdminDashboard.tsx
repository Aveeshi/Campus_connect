import React, { useState, useEffect } from 'react';
import { 
  Users, CheckCircle, XCircle, Clock, Trash2, 
  AlertTriangle, Eye, Search, Zap, Shield, Image, Edit3
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  karmaPoints: number;
  warningCount: number;
  branch: string;
  year: string;
  mobile: string;
  collegeIdPath?: string;
  aadharPath?: string;
  pendingEmail?: string;
  pendingMobile?: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  posterName: string;
  performerName: string | null;
  createdAt: string;
}

const AdminDashboard: React.FC = () => {
  const { token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'approvals' | 'users' | 'tasks' | 'profile-updates'>('approvals');
  const [users, setUsers] = useState<User[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [profileUpdates, setProfileUpdates] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  
  // Single User View State
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userHistory, setUserHistory] = useState<Task[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab, token]);

  const fetchData = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      if (activeTab === 'tasks') {
        const res = await fetch('http://localhost:8081/api/admin/tasks', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setTasks(data.map((t: any) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            status: t.status,
            posterName: t.poster.name,
            performerName: t.performer?.name || null,
            createdAt: t.createdAt
          })));
        }
      } else if (activeTab === 'profile-updates') {
        const res = await fetch('http://localhost:8081/api/admin/profile-updates', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) setProfileUpdates(await res.json());
      } else {
        const res = await fetch('http://localhost:8081/api/admin/users', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) setUsers(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch admin data', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (endpoint: string, method: string = 'POST') => {
    try {
      const res = await fetch(`http://localhost:8081/api/admin/${endpoint}`, {
        method,
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
        if (selectedUser) fetchUserDetail(selectedUser.id);
      }
    } catch (err) {
      console.error('Admin action failed', err);
    }
  };

  const fetchUserDetail = async (userId: number) => {
    setIsHistoryLoading(true);
    try {
      const [uRes, hRes] = await Promise.all([
        fetch(`http://localhost:8081/api/admin/users/${userId}`, { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch(`http://localhost:8081/api/admin/users/${userId}/history`, { headers: { 'Authorization': `Bearer ${token}` } })
      ]);
      
      if (uRes.ok) setSelectedUser(await uRes.json());
      if (hRes.ok) setUserHistory(await hRes.json());
    } catch (err) {
      console.error('Failed to fetch user details', err);
    } finally {
      setIsHistoryLoading(false);
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || u.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const pendingUsers = users.filter(u => u.status === 'PENDING');
  const approvedUsers = users.filter(u => u.status === 'APPROVED');
  const rejectedUsers = users.filter(u => u.status === 'REJECTED');

  const newTasks = tasks.filter(t => t.status === 'OPEN' && !t.performerName);
  const ongoingTasks = tasks.filter(t => t.status === 'OPEN' && t.performerName);
  const completedTasks = tasks.filter(t => t.status === 'COMPLETED');

  return (
    <div className="app-container" style={{ overflowY: 'auto' }}>
      {/* Mesmerizing ambient background blobs */}
      <div className="ambient-blob blob-1"></div>
      <div className="ambient-blob blob-2"></div>
      <div className="ambient-blob blob-3"></div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Admin Header */}
        <header style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '2.5rem',
          padding: '1.5rem 2rem',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '1.5rem',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
              padding: '0.75rem',
              borderRadius: '1rem',
              color: 'white',
              boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
            }}>
              <Shield size={32} />
            </div>
            <div>
              <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.15rem', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Admin Portal</h1>
              <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontWeight: 600, fontSize: '1rem' }}>Secure Campus Moderation & Verification</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div className="admin-tabs">
              <button className={`admin-tab ${activeTab === 'approvals' ? 'active' : ''}`} onClick={() => setActiveTab('approvals')}>
                <Clock size={18} /> Approvals
              </button>
              <button className={`admin-tab ${activeTab === 'profile-updates' ? 'active' : ''}`} onClick={() => setActiveTab('profile-updates')}>
                <Edit3 size={18} /> Profile Edits
              </button>
              <button className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                <Users size={18} /> Directory
              </button>
              <button className={`admin-tab ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
                <Zap size={18} /> Task Board
              </button>
            </div>
            <button onClick={logout} className="action-btn delete" title="Logout" style={{ width: '40px', height: '40px' }}>
              <XCircle size={20} />
            </button>
          </div>
        </header>

        {activeTab === 'approvals' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {/* Pending Section */}
            <div className="admin-table-card" style={{ borderTop: '4px solid #f59e0b' }}>
              <div style={{ padding: '1.25rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#92400e' }}>Pending Approval</h3>
                <span className="status-pill pending">{pendingUsers.length}</span>
              </div>
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {pendingUsers.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>No pending requests</div>
                ) : (
                  pendingUsers.map(u => (
                    <div key={u.id} className="user-item-mini" style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div onClick={() => fetchUserDetail(u.id)} style={{ cursor: 'pointer' }}>
                        <div style={{ fontWeight: 600 }}>{u.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{u.branch} • {u.year}</div>
                      </div>
                      <div className="action-group">
                        <button className="action-btn approve" onClick={() => handleAction(`users/${u.id}/status?status=APPROVED`)}>
                          <CheckCircle size={16} />
                        </button>
                        <button className="action-btn reject" onClick={() => handleAction(`users/${u.id}/status?status=REJECTED`)}>
                          <XCircle size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Approved Section */}
            <div className="admin-table-card" style={{ borderTop: '4px solid #10b981' }}>
              <div style={{ padding: '1.25rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#065f46' }}>Recently Approved</h3>
                <span className="status-pill approved">{approvedUsers.length}</span>
              </div>
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {approvedUsers.slice(0, 10).map(u => (
                  <div key={u.id} className="user-item-mini" style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div onClick={() => fetchUserDetail(u.id)} style={{ cursor: 'pointer' }}>
                      <div style={{ fontWeight: 600 }}>{u.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{u.email}</div>
                    </div>
                    <button className="action-btn" onClick={() => fetchUserDetail(u.id)}><Eye size={16} /></button>
                  </div>
                ))}
              </div>
            </div>

            {/* Rejected Section */}
            <div className="admin-table-card" style={{ borderTop: '4px solid #ef4444' }}>
              <div style={{ padding: '1.25rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#991b1b' }}>Rejected / Blocked</h3>
                <span className="status-pill rejected">{rejectedUsers.length}</span>
              </div>
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {rejectedUsers.map(u => (
                  <div key={u.id} className="user-item-mini" style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div onClick={() => fetchUserDetail(u.id)} style={{ cursor: 'pointer' }}>
                      <div style={{ fontWeight: 600 }}>{u.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{u.email}</div>
                    </div>
                    <button className="action-btn approve" title="Restore" onClick={() => handleAction(`users/${u.id}/status?status=PENDING`)}>
                      <CheckCircle size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === 'profile-updates' ? (
          <div className="admin-table-card" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b', marginBottom: '1.5rem' }}>Pending Profile Edits</h2>
            {isLoading ? (
              <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>Loading updates...</div>
            ) : profileUpdates.length === 0 ? (
              <div style={{ padding: '4rem', textAlign: 'center', background: '#f8fafc', borderRadius: '1rem', border: '1px dashed #cbd5e1', color: '#64748b' }}>
                No pending profile updates require approval.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {profileUpdates.map(u => (
                  <div key={u.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: '#1e293b' }}>{u.name}</h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem', color: '#475569', fontSize: '0.9rem' }}>
                        {u.pendingEmail && (
                          <>
                            <div style={{ fontWeight: 600 }}>Email Request:</div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              <span style={{ textDecoration: 'line-through', color: '#ef4444' }}>{u.email}</span>
                              <span>→</span>
                              <span style={{ color: '#10b981', fontWeight: 600 }}>{u.pendingEmail}</span>
                            </div>
                          </>
                        )}
                        {u.pendingMobile && (
                          <>
                            <div style={{ fontWeight: 600 }}>Mobile Request:</div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              <span style={{ textDecoration: 'line-through', color: '#ef4444' }}>{u.mobile || 'None'}</span>
                              <span>→</span>
                              <span style={{ color: '#10b981', fontWeight: 600 }}>{u.pendingMobile}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button className="btn-secondary" style={{ padding: '0.5rem 1rem', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => handleAction(`profile-updates/${u.id}/reject`)}>
                        <XCircle size={18} /> Reject
                      </button>
                      <button className="btn-primary" style={{ padding: '0.5rem 1rem', background: '#10b981', borderColor: '#10b981' }} onClick={() => handleAction(`profile-updates/${u.id}/approve`)}>
                        <CheckCircle size={18} /> Approve Changes
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Controls Bar */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center' }}>
              <div className="search-wrapper">
                <Search size={18} className="search-icon" />
                <input 
                  type="text" 
                  placeholder={activeTab === 'tasks' ? "Search tasks..." : "Search students by name or email..."} 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="admin-search"
                />
              </div>
              {activeTab === 'users' && (
                <select className="admin-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option value="ALL">All Status</option>
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              )}
            </div>

            {/* Content Table */}
            <div className="admin-table-card">
              {isLoading ? (
                <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>Loading data...</div>
              ) : (
                <table className="admin-table">
                  <thead>
                    {activeTab === 'tasks' ? (
                      <tr>
                        <th>Task Information</th>
                        <th>Poster</th>
                        <th>Performer</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    ) : (
                      <tr>
                        <th>Student Details</th>
                        <th>Academic Info</th>
                        <th>Status</th>
                        <th>Engagement</th>
                        <th>Actions</th>
                      </tr>
                    )}
                  </thead>
                  <tbody>
                    {activeTab === 'tasks' ? (
                      <td colSpan={6} style={{ padding: 0 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', padding: '1rem' }}>
                          {/* Newly Added */}
                          <div className="admin-table-card" style={{ borderTop: '4px solid #6366f1' }}>
                            <div style={{ padding: '0.75rem', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#4338ca' }}>
                              Newly Added <span className="status-pill" style={{ background: '#e0e7ff', color: '#4338ca' }}>{newTasks.length}</span>
                            </div>
                            <div style={{ padding: '0.5rem' }}>
                              {newTasks.map(t => (
                                <div key={t.id} style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: 'white', borderRadius: '8px', marginBottom: '0.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.title}</div>
                                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>By: {t.posterName}</div>
                                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                    <button className="action-btn delete" onClick={() => handleAction(`tasks/${t.id}`, 'DELETE')}>
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                              {newTasks.length === 0 && <div style={{ padding: '1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>No new tasks</div>}
                            </div>
                          </div>

                          {/* Ongoing */}
                          <div className="admin-table-card" style={{ borderTop: '4px solid #f59e0b' }}>
                            <div style={{ padding: '0.75rem', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#b45309' }}>
                              Ongoing <span className="status-pill" style={{ background: '#fef3c7', color: '#b45309' }}>{ongoingTasks.length}</span>
                            </div>
                            <div style={{ padding: '0.5rem' }}>
                              {ongoingTasks.map(t => (
                                <div key={t.id} style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: 'white', borderRadius: '8px', marginBottom: '0.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.title}</div>
                                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
                                    Posted: {t.posterName} <br/>
                                    Accepted: <span style={{ color: '#b45309', fontWeight: 600 }}>{t.performerName}</span>
                                  </div>
                                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                    <button className="action-btn delete" onClick={() => handleAction(`tasks/${t.id}`, 'DELETE')}>
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                              {ongoingTasks.length === 0 && <div style={{ padding: '1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>No tasks in progress</div>}
                            </div>
                          </div>

                          {/* Completed */}
                          <div className="admin-table-card" style={{ borderTop: '4px solid #10b981' }}>
                            <div style={{ padding: '0.75rem', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#047857' }}>
                              Completed <span className="status-pill" style={{ background: '#dcfce7', color: '#047857' }}>{completedTasks.length}</span>
                            </div>
                            <div style={{ padding: '0.5rem' }}>
                              {completedTasks.map(t => (
                                <div key={t.id} style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: '#f8fafc', borderRadius: '8px', marginBottom: '0.5rem' }}>
                                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#64748b', textDecoration: 'line-through' }}>{t.title}</div>
                                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>Done by: {t.performerName}</div>
                                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                    <button className="action-btn delete" onClick={() => handleAction(`tasks/${t.id}`, 'DELETE')}>
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                              {completedTasks.length === 0 && <div style={{ padding: '1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>No completed tasks</div>}
                            </div>
                          </div>
                        </div>
                      </td>
                    ) : (
                      filteredUsers.map(user => (
                        <tr key={user.id} onClick={() => fetchUserDetail(user.id)} style={{ cursor: 'pointer' }}>
                          <td>
                            <div style={{ fontWeight: 600 }}>{user.name}</div>
                            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.email}</div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 500 }}>{user.branch}</div>
                            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Year {user.year}</div>
                          </td>
                          <td><span className={`status-pill ${user.status.toLowerCase()}`}>{user.status}</span></td>
                          <td>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontWeight: 600, color: '#f59e0b' }}>{user.karmaPoints} KP</span>
                              <span style={{ fontSize: '0.7rem', color: user.warningCount > 0 ? '#ef4444' : '#94a3b8' }}>Warnings: {user.warningCount}</span>
                            </div>
                          </td>
                          <td onClick={(e) => e.stopPropagation()}>
                            <div className="action-group">
                              <button className="action-btn warn" title="Issue Warning" onClick={() => handleAction(`users/${user.id}/warn`)}>
                                <AlertTriangle size={16} />
                              </button>
                              <button className="action-btn delete" title="Remove User" onClick={() => handleAction(`users/${user.id}`, 'DELETE')}>
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {/* User Detail Modal */}
        {selectedUser && (
          <div style={{ 
            position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', 
            backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', 
            alignItems: 'center', justifyContent: 'center', padding: '2rem' 
          }} onClick={() => setSelectedUser(null)}>
            <div style={{ 
              backgroundColor: 'white', borderRadius: '24px', width: '100%', 
              maxWidth: '900px', maxHeight: '90vh', overflow: 'hidden', 
              display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' 
            }} onClick={e => e.stopPropagation()}>
              
              <div style={{ padding: '2rem', background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'white' }}>{selectedUser.name}</h2>
                    <p style={{ margin: '0.5rem 0', opacity: 0.8, fontSize: '1.1rem' }}>{selectedUser.email} • {selectedUser.mobile || 'No Mobile'}</p>
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                      <span className="role-pill student">{selectedUser.branch}</span>
                      <span className="role-pill student">Batch: {selectedUser.year}</span>
                      <span className={`status-pill ${selectedUser.status.toLowerCase()}`}>{selectedUser.status}</span>
                    </div>
                  </div>
                  <button onClick={() => setSelectedUser(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}>
                    <XCircle size={24} />
                  </button>
                </div>
              </div>

              <div style={{ padding: '2rem', flex: 1, overflowY: 'auto', display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Account Stats</h4>
                    <div className="admin-table-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#64748b' }}>Karma Points</span>
                        <strong style={{ color: '#f59e0b' }}>{selectedUser.karmaPoints}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#64748b' }}>Warning Level</span>
                        <strong style={{ color: selectedUser.warningCount > 0 ? '#ef4444' : '#10b981' }}>{selectedUser.warningCount}</strong>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Verification Documents</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <a 
                        href={selectedUser.collegeIdPath ? `http://localhost:8081/api/admin/files/${selectedUser.collegeIdPath}` : '#'} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="doc-preview-card"
                        style={{ textDecoration: 'none', color: 'inherit' }}
                        onClick={(e) => !selectedUser.collegeIdPath && e.preventDefault()}
                      >
                        <div className="doc-thumbnail">
                          <Image size={24} style={{ opacity: 0.5 }} />
                        </div>
                        <span style={{ fontSize: '0.7rem', fontWeight: 600, textAlign: 'center' }}>
                          {selectedUser.collegeIdPath ? 'View College ID' : 'ID Not Uploaded'}
                        </span>
                      </a>
                      <a 
                        href={selectedUser.aadharPath ? `http://localhost:8081/api/admin/files/${selectedUser.aadharPath}` : '#'} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="doc-preview-card"
                        style={{ textDecoration: 'none', color: 'inherit' }}
                        onClick={(e) => !selectedUser.aadharPath && e.preventDefault()}
                      >
                        <div className="doc-thumbnail">
                          <Image size={24} style={{ opacity: 0.5 }} />
                        </div>
                        <span style={{ fontSize: '0.7rem', fontWeight: 600, textAlign: 'center' }}>
                          {selectedUser.aadharPath ? 'View Aadhar Card' : 'Aadhar Not Uploaded'}
                        </span>
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Quick Actions</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {selectedUser.status === 'PENDING' ? (
                        <button className="btn-primary" style={{ padding: '0.75rem', background: '#10b981' }} onClick={() => handleAction(`users/${selectedUser.id}/status?status=APPROVED`)}>
                          <CheckCircle size={18} /> Approve & Verify Student
                        </button>
                      ) : (
                        <button className="btn-secondary" style={{ padding: '0.75rem', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => handleAction(`users/${selectedUser.id}/status?status=REJECTED`)}>
                          <AlertTriangle size={18} /> Revoke Access
                        </button>
                      )}
                      <button className="btn-secondary" style={{ padding: '0.75rem' }} onClick={() => handleAction(`users/${selectedUser.id}/warn`)}>
                        <AlertTriangle size={18} /> Issue Warning
                      </button>
                      <button className="btn-secondary" style={{ padding: '0.75rem', borderColor: '#ef4444', background: '#fee2e2' }} onClick={() => handleAction(`users/${selectedUser.id}`, 'DELETE')}>
                        <Trash2 size={18} /> Permanently Delete
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.05em', marginBottom: '1rem' }}>Task History (Posted & Performed)</h4>
                  {isHistoryLoading ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Loading history...</div>
                  ) : userHistory.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8', background: '#f8fafc', borderRadius: '1rem', border: '1px dashed #e2e8f0' }}>
                      No tasks in history yet.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {userHistory.map(task => (
                        <div key={task.id} className="perk-card" style={{ padding: '1rem', background: '#f8fafc', flexDirection: 'row', alignItems: 'center' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700 }}>{task.title}</div>
                            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem' }}>
                              {task.posterName === selectedUser.name ? 'Posted by them' : `Performed by them (Posted by ${task.posterName})`}
                            </div>
                          </div>
                          <span className={`status-pill ${task.status.toLowerCase()}`}>{task.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

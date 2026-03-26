import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Mail, Phone, BookOpen, GraduationCap, Award, AlertTriangle, CheckCircle, ShieldAlert, Edit2, Save, X, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  mobile: string;
  branch: string;
  year: string;
  karmaPoints: number;
  warningCount: number;
  status: string;
  role: string;
  profilePicPath?: string;
  pendingEmail?: string;
  pendingMobile?: string;
}

const Profile = () => {
  const { token, updateName } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({ name: '', email: '', mobile: '', branch: '', year: '' });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchProfile = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/user/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        setEditFormData({
          name: data.name || '',
          email: data.email || '',
          mobile: data.mobile || '',
          branch: data.branch || '',
          year: data.year || '',
        });
      }
    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProfile();
  }, [token]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('name', editFormData.name);
      formData.append('email', editFormData.email);
      formData.append('mobile', editFormData.mobile);
      formData.append('branch', editFormData.branch);
      formData.append('year', editFormData.year);
      if (avatarFile) {
        formData.append('profilePic', avatarFile);
      }

      const res = await fetch('http://localhost:8081/api/user/me', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (res.ok) {
        setIsEditing(false);
        setAvatarFile(null);
        updateName(editFormData.name);
        fetchProfile(); // reload robustly from DB instead of local patch since pending fields might exist now
      } else {
        alert('Failed to update profile');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating profile');
    }
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setAvatarFile(null);
    setAvatarPreview(null);
    if (profile) {
      setEditFormData({
        name: profile.name || '',
        email: profile.email || '',
        mobile: profile.mobile || '',
        branch: profile.branch || '',
        year: profile.year || '',
      });
    }
  };

  if (loading) return <div className="app-container" style={{ padding: '4rem', textAlign: 'center' }}>Loading Profile...</div>;
  if (!profile) return <div className="app-container" style={{ padding: '4rem', textAlign: 'center' }}>Failed to load profile.</div>;

  const displayAvatar = avatarPreview || profile.profilePicPath || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=4f46e5&color=fff&size=150`;

  return (
    <div className="app-container" style={{ background: '#f8fafc', minHeight: '100vh', padding: 0 }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '1rem 2rem', position: 'sticky', top: 0, zIndex: 10, display: 'flex', alignItems: 'center', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        <button className="icon-btn" onClick={() => navigate(-1)} style={{ marginRight: '1rem', border: 'none', background: 'transparent', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#64748b" />
        </button>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#1e293b' }}>Student Profile</h2>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        {/* Banner and Avatar Hero */}
        <div style={{ 
          background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)', 
          height: '200px', 
          borderRadius: '24px 24px 0 0',
          position: 'relative',
          marginBottom: '5rem'
        }}>
          <div style={{
            position: 'absolute',
            bottom: '-60px',
            left: '3rem',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'white',
            padding: '4px',
            boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'
          }}>
            <img 
              src={displayAvatar} 
              alt="Profile Avatar" 
              style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} 
            />
            {isEditing && (
              <button 
                onClick={() => fileInputRef.current?.click()}
                style={{
                  position: 'absolute', bottom: 0, right: 0,
                  background: '#10b981', color: 'white', border: 'none',
                  borderRadius: '50%', width: '36px', height: '36px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                <Camera size={18} />
              </button>
            )}
            <input type="file" hidden ref={fileInputRef} accept="image/*" onChange={handleFileChange} />
          </div>
          
          <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', display: 'flex', gap: '0.5rem' }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 600, fontSize: '0.875rem' }}>
              {profile.role}
            </span>
            <span style={{ background: profile.status === 'APPROVED' ? 'rgba(16, 185, 129, 0.9)' : 'rgba(239, 68, 68, 0.9)', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 600, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {profile.status === 'APPROVED' ? <CheckCircle size={14} /> : <ShieldAlert size={14} />}
              {profile.status}
            </span>
          </div>
        </div>

        <div style={{ padding: '0 1rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            {isEditing ? (
              <input 
                value={editFormData.name} 
                onChange={e => setEditFormData({...editFormData, name: e.target.value})}
                style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.25rem 0.5rem', width: '100%', maxWidth: '400px', display: 'block' }}
              />
            ) : (
              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', margin: 0 }}>{profile.name}</h1>
            )}
            <p style={{ color: '#64748b', fontSize: '1.1rem', marginTop: '0.25rem' }}>CampusConnect Member</p>
          </div>
          
          <div>
            {!isEditing ? (
              <button className="btn-secondary" onClick={() => setIsEditing(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem' }}>
                <Edit2 size={16} /> Edit Profile
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-secondary" onClick={cancelEdit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', color: '#64748b' }}>
                  <X size={16} /> Cancel
                </button>
                <button className="btn-primary" onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                  <Save size={16} /> Save
                </button>
              </div>
            )}
          </div>
        </div>

        {(profile.pendingEmail || profile.pendingMobile) ? (
          <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', padding: '1rem', borderRadius: '12px', marginBottom: '2rem', marginInline: '1rem', color: '#b45309', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <AlertTriangle size={20} />
            <span>You have updates pending Admin approval. Changes to sensitive fields won't appear until verified.</span>
          </div>
        ) : null}

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div className="admin-table-card" style={{ padding: '1.5rem', textAlign: 'center', borderTop: '4px solid #f59e0b', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <div style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Karma Points</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Award size={28} /> {profile.karmaPoints}
            </div>
          </div>
          <div className="admin-table-card" style={{ padding: '1.5rem', textAlign: 'center', borderTop: '4px solid #3b82f6', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <div style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Tasks Completed</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#2563eb' }}>0</div>
          </div>
          <div className="admin-table-card" style={{ padding: '1.5rem', textAlign: 'center', borderTop: profile.warningCount > 0 ? '4px solid #ef4444' : '4px solid #10b981', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <div style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Warnings</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: profile.warningCount > 0 ? '#ef4444' : '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              {profile.warningCount > 0 ? <AlertTriangle size={28} /> : null} {profile.warningCount}
            </div>
          </div>
        </div>

        {/* Contact & Academic Details */}
        <div className="admin-table-card" style={{ padding: '2rem', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
            Account Details
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) minmax(250px, 1fr)', gap: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: '#f1f5f9', borderRadius: '12px', color: '#64748b' }}>
                  <Mail size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</div>
                  {isEditing ? (
                    <input 
                      value={editFormData.email} onChange={e => setEditFormData({...editFormData, email: e.target.value})}
                      style={{ marginTop: '0.25rem', padding: '0.25rem 0.5rem', border: '1px solid #cbd5e1', borderRadius: '6px', width: '100%', display: 'block' }}
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                      <div style={{ fontSize: '1rem', fontWeight: 500, color: '#334155', wordBreak: 'break-all' }}>{profile.email}</div>
                      {profile.pendingEmail && (
                        <span style={{ fontSize: '0.75rem', background: '#fef3c7', color: '#d97706', padding: '0.1rem 0.5rem', borderRadius: '12px', fontWeight: 600 }}>
                          ⏳ Pending
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: '#f1f5f9', borderRadius: '12px', color: '#64748b' }}>
                  <Phone size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mobile Number</div>
                  {isEditing ? (
                    <input 
                      type="text"
                      maxLength={10}
                      value={editFormData.mobile} 
                      onChange={e => {
                        const val = e.target.value.replace(/\D/g, '');
                        if (val.length <= 10) setEditFormData({...editFormData, mobile: val});
                      }}
                      style={{ marginTop: '0.25rem', padding: '0.25rem 0.5rem', border: '1px solid #cbd5e1', borderRadius: '6px', width: '100%', display: 'block' }}
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                      <div style={{ fontSize: '1rem', fontWeight: 500, color: '#334155' }}>{profile.mobile || 'Not Provided'}</div>
                      {profile.pendingMobile && (
                        <span style={{ fontSize: '0.75rem', background: '#fef3c7', color: '#d97706', padding: '0.1rem 0.5rem', borderRadius: '12px', fontWeight: 600 }}>
                          ⏳ Pending
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: '#f1f5f9', borderRadius: '12px', color: '#64748b' }}>
                  <BookOpen size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Branch / Department</div>
                  {isEditing ? (
                    <input 
                      value={editFormData.branch} onChange={e => setEditFormData({...editFormData, branch: e.target.value})}
                      style={{ marginTop: '0.25rem', padding: '0.25rem 0.5rem', border: '1px solid #cbd5e1', borderRadius: '6px', width: '100%', display: 'block' }}
                    />
                  ) : (
                    <div style={{ fontSize: '1rem', fontWeight: 500, color: '#334155', marginTop: '0.25rem' }}>{profile.branch}</div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: '#f1f5f9', borderRadius: '12px', color: '#64748b' }}>
                  <GraduationCap size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Academic Year</div>
                  {isEditing ? (
                    <input 
                      value={editFormData.year} onChange={e => setEditFormData({...editFormData, year: e.target.value})}
                      style={{ marginTop: '0.25rem', padding: '0.25rem 0.5rem', border: '1px solid #cbd5e1', borderRadius: '6px', width: '100%', display: 'block' }}
                    />
                  ) : (
                    <div style={{ fontSize: '1rem', fontWeight: 500, color: '#334155', marginTop: '0.25rem' }}>{profile.year}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, User, Calendar, Clock, ArrowLeft, Trash2 } from 'lucide-react';
import CreateLostFoundPostModal from '../components/CreateLostFoundPostModal';
import { useNavigate } from 'react-router-dom';

interface LostFoundPost {
  id: number;
  authorId: number;
  authorName: string;
  authorProfilePicPath: string | null;
  itemName: string;
  description: string;
  lostDate: string;
  lostTime: string;
  imagePath: string | null;
  status: string;
  createdAt: string;
}

const LostFound = () => {
  const { token, name, role } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<LostFoundPost[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/lostfound/posts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setPosts(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch lost and found posts', err);
    }
  };

  const handleFoundClick = (post: LostFoundPost) => {
    if (name === post.authorName) {
      alert("This is your own report.");
      return;
    }
    
    navigate('/chat', {
      state: {
        initiateChatWith: {
          id: post.authorId,
          name: post.authorName,
          profilePicPath: post.authorProfilePicPath
        }
      }
    });
  };

  const handleDeletePost = async (postId: number) => {
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    try {
      const res = await fetch(`http://localhost:8081/api/lostfound/posts/${postId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchPosts();
      } else {
        alert("Failed to delete post.");
      }
    } catch (err) {
      console.error("Error deleting post", err);
    }
  };

  // Helper to format date nicely
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Helper to format time nicely
  const formatTime = (timeString: string) => {
    // timeString is like "14:30:00"
    if (!timeString) return '';
    const [hour, min] = timeString.split(':');
    const d = new Date();
    d.setHours(parseInt(hour, 10));
    d.setMinutes(parseInt(min, 10));
    return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div style={{ padding: '2rem 5%', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.5rem 0' }}>Lost & Found</h1>
          <p style={{ color: '#64748b', margin: 0 }}>Report lost items or help reunite them with their owners.</p>
        </div>
        <div>
          <button 
            onClick={() => navigate('/dashboard')} 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              backgroundColor: '#ffffff', 
              color: '#334155', 
              border: '1px solid #e2e8f0', 
              padding: '8px 16px', 
              borderRadius: '8px', 
              fontWeight: 600, 
              cursor: 'pointer', 
              transition: 'all 0.2s',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              marginRight: '1rem'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
          >
            <ArrowLeft size={18} />
            Return to Dashboard
          </button>
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="btn-primary" 
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#ef4444' }}
          >
            <Plus size={20} />
            Report Lost Item
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {posts.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>No lost items reported currently.</p>
          </div>
        ) : (
          posts.map(post => (
            <div key={post.id} style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column' }}>
              {/* Image Section */}
              <div style={{ height: '200px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                {post.imagePath ? (
                  <img src={`http://localhost:8081/api/admin/files/${post.imagePath}`} alt={post.itemName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ color: '#94a3b8', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '3rem', fontWeight: 800, opacity: 0.2 }}>?</span>
                    <span style={{ fontSize: '0.875rem' }}>No Image</span>
                  </div>
                )}
                <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: '#ef4444', color: 'white', padding: '4px 10px', borderRadius: '6px', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Lost
                </div>
              </div>

              {/* Content Section */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {post.authorProfilePicPath ? 
                      <img src={`http://localhost:8081/api/admin/files/${post.authorProfilePicPath}`} alt={post.authorName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 
                      <User size={16} color="#64748b" />}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#334155' }}>{post.authorName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Reported {new Date(post.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '0 0 8px 0' }}>{post.itemName}</h3>
                {post.description && (
                  <p style={{ color: '#64748b', fontSize: '0.875rem', margin: '0 0 16px 0', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {post.description}
                  </p>
                )}

                <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '8px', padding: '12px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c', fontSize: '0.875rem', fontWeight: 500 }}>
                    <Calendar size={16} />
                    Lost on: {formatDate(post.lostDate)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c', fontSize: '0.875rem', fontWeight: 500 }}>
                    <Clock size={16} />
                    Around: {formatTime(post.lostTime)}
                  </div>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => handleFoundClick(post)} 
                    disabled={name === post.authorName}
                    style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: name === post.authorName ? '#e2e8f0' : '#10b981', color: name === post.authorName ? '#94a3b8' : 'white', fontWeight: 600, cursor: name === post.authorName ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'background-color 0.2s', boxShadow: name === post.authorName ? 'none' : '0 4px 6px rgba(16, 185, 129, 0.2)' }}
                    onMouseOver={(e) => { if(name !== post.authorName) e.currentTarget.style.backgroundColor = '#059669' }}
                    onMouseOut={(e) => { if(name !== post.authorName) e.currentTarget.style.backgroundColor = '#10b981' }}
                  >
                    <Search size={18} />
                    {name === post.authorName ? 'Your Report' : 'I Found It! / Chat'}
                  </button>
                  {(name === post.authorName || role === 'ADMIN') && (
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      style={{ padding: '12px', borderRadius: '8px', border: '1px solid #f87171', backgroundColor: '#fef2f2', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                      onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2' }}
                      onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fef2f2' }}
                      title="Delete Report"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <CreateLostFoundPostModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        token={token} 
        onPostCreated={fetchPosts} 
      />
    </div>
  );
};

export default LostFound;

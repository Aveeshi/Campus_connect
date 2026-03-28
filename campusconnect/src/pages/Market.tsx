import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, ShoppingCart, User, IndianRupee, ArrowLeft, Trash2 } from 'lucide-react';
import CreateMarketPostModal from '../components/CreateMarketPostModal';
import { useNavigate } from 'react-router-dom';

interface MarketPost {
  id: number;
  authorId: number;
  authorName: string;
  authorProfilePicPath: string | null;
  itemName: string;
  description: string;
  price: number;
  imagePath: string | null;
  status: string;
  createdAt: string;
}

const Market = () => {
  const { token, name, role } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<MarketPost[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/market/posts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setPosts(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch market posts', err);
    }
  };

  const handleBuyClick = (post: MarketPost) => {
    if (name === post.authorName) {
      alert("This is your own listing.");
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
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    try {
      const res = await fetch(`http://localhost:8081/api/market/posts/${postId}`, {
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

  return (
    <div style={{ padding: '2rem 5%', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.5rem 0' }}>Second Hand Market</h1>
          <p style={{ color: '#64748b', margin: 0 }}>Buy and sell campus essentials gently used by peers.</p>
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
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#f59e0b' }}
          >
            <Plus size={20} />
            Sell an Item
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {posts.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>No items listed for sale right now. Be the first to start selling!</p>
          </div>
        ) : (
          posts.map(post => (
            <div key={post.id} style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column' }}>
              {/* Image Section */}
              <div style={{ height: '220px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                {post.imagePath ? (
                  <img src={`http://localhost:8081/api/admin/files/${post.imagePath}`} alt={post.itemName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ color: '#94a3b8', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '3rem', fontWeight: 800, opacity: 0.2 }}>?</span>
                    <span style={{ fontSize: '0.875rem' }}>No Image</span>
                  </div>
                )}
                <div style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(15, 23, 42, 0.85)', color: 'white', padding: '6px 12px', borderRadius: '20px', fontWeight: 800, fontSize: '1.25rem', display: 'flex', alignItems: 'center' }}>
                  <IndianRupee size={18} style={{ marginRight: '2px' }} />
                  {post.price.toLocaleString()}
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
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{new Date(post.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '0 0 8px 0' }}>{post.itemName}</h3>
                {post.description && (
                  <p style={{ color: '#64748b', fontSize: '0.875rem', margin: '0 0 16px 0', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {post.description}
                  </p>
                )}

                <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => handleBuyClick(post)} 
                    disabled={name === post.authorName}
                    style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: name === post.authorName ? '#e2e8f0' : '#f59e0b', color: name === post.authorName ? '#94a3b8' : 'white', fontWeight: 600, cursor: name === post.authorName ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'background-color 0.2s', boxShadow: name === post.authorName ? 'none' : '0 4px 6px rgba(245, 158, 11, 0.2)' }}
                    onMouseOver={(e) => { if(name !== post.authorName) e.currentTarget.style.backgroundColor = '#d97706' }}
                    onMouseOut={(e) => { if(name !== post.authorName) e.currentTarget.style.backgroundColor = '#f59e0b' }}
                  >
                    <ShoppingCart size={18} />
                    {name === post.authorName ? 'Your Listing' : 'Buy Now / Chat'}
                  </button>
                  {(name === post.authorName || role === 'ADMIN') && (
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      style={{ padding: '12px', borderRadius: '8px', border: '1px solid #f87171', backgroundColor: '#fef2f2', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                      onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2' }}
                      onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fef2f2' }}
                      title="Delete Listing"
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

      <CreateMarketPostModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        token={token} 
        onPostCreated={fetchPosts} 
      />
    </div>
  );
};

export default Market;

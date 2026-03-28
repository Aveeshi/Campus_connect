import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Crown, Zap, Star, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Perk {
  id: string;
  title: string;
  description: string;
  cost: number;
  icon: React.ReactNode;
  color: string;
}

const PERKS: Perk[] = [
  { id: '1', title: 'Priority Support', description: 'Get your queries resolved faster by admins.', cost: 100, icon: <Crown size={24} />, color: '#f59e0b' },
  { id: '2', title: 'Profile Highlight', description: 'Stand out in the student directory with a glowing profile.', cost: 250, icon: <Sparkles size={24} />, color: '#ec4899' },
  { id: '3', title: 'Custom Avatar Frame', description: 'Unlock special frames for your profile picture.', cost: 150, icon: <Star size={24} />, color: '#8b5cf6' },
  { id: '4', title: 'Event Fast-Track', description: 'Skip the line for limited-capacity campus events.', cost: 300, icon: <Zap size={24} />, color: '#10b981' },
];

const Store = () => {
  const navigate = useNavigate();
  const { token, karmaPoints, ownedPerks, updateKarma, updatePerks } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      if (!token) return;
      try {
        const response = await fetch('http://localhost:8081/api/store/status', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          updateKarma(data.karmaPoints);
          updatePerks(data.ownedPerks);
        }
      } catch (err) {
        console.error('Failed to fetch store status', err);
      }
    };
    fetchStatus();
  }, [token]);

  const handlePurchase = async (perk: Perk) => {
    if (karmaPoints >= perk.cost && !ownedPerks.includes(perk.id)) {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('http://localhost:8081/api/store/purchase', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
          },
          body: JSON.stringify({ perkId: perk.id, cost: perk.cost })
        });
        
        if (!response.ok) {
          throw new Error('Purchase failed server-side');
        }

        updateKarma(karmaPoints - perk.cost);
        updatePerks([...ownedPerks, perk.id]);
      } catch (err: any) {
        setError(err.message || 'Failed to complete purchase');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="app-container" style={{ overflowY: 'auto' }}>
      {/* Mesmerizing ambient background blobs */}
      <div className="ambient-blob blob-1"></div>
      <div className="ambient-blob blob-2"></div>
      <div className="ambient-blob blob-3"></div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => navigate('/dashboard')} 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                backgroundColor: 'rgba(255,255,255,0.1)', 
                color: 'var(--text-main)', 
                border: '1px solid rgba(255,255,255,0.2)', 
                padding: '8px 16px', 
                borderRadius: '8px', 
                fontWeight: 600, 
                cursor: 'pointer', 
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s' 
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)' }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)' }}
            >
              <ArrowLeft size={18} />
              Return to Dashboard
            </button>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.025em' }}>
              Karma Store
            </h1>
          </div>
          
          <div className="karma-badge">
            <Sparkles size={18} color="#f59e0b" />
            <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-main)' }}>{karmaPoints} KP</span>
          </div>
        </header>

        {error && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.15)', 
            color: '#ef4444', 
            padding: '1rem', 
            borderRadius: '12px', 
            marginBottom: '2rem',
            textAlign: 'center',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            backdropFilter: 'blur(8px)'
          }}>
            {error}
          </div>
        )}

        {/* Perks Grid */}
        <div className="store-grid">
          {PERKS.map(perk => {
            const isOwned = ownedPerks.includes(perk.id);
            const canAfford = karmaPoints >= perk.cost;

            return (
              <div key={perk.id} className={`perk-card ${isOwned ? 'owned' : ''} ${!canAfford && !isOwned ? 'unaffordable' : ''}`}>
                <div className="perk-icon-wrapper" style={{ background: `${perk.color}20`, color: perk.color }}>
                  {perk.icon}
                </div>
                <h3 className="perk-title">{perk.title}</h3>
                <p className="perk-description">{perk.description}</p>
                
                <div className="perk-footer">
                  <div className="perk-cost">
                    <Sparkles size={16} />
                    <span>{perk.cost} KP</span>
                  </div>
                  
                  <button 
                    onClick={() => handlePurchase(perk)}
                    disabled={isOwned || !canAfford || isLoading}
                    className={`perk-btn ${isOwned ? 'btn-owned' : canAfford ? 'btn-buy' : 'btn-disabled'}`}
                  >
                    {isLoading ? <Loader2 className="animate-spin" size={16} /> : (isOwned ? 'Owned' : canAfford ? 'Buy Perk' : 'Need more KP')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </div>
  );
};

export default Store;

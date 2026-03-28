import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, User as UserIcon, ArrowLeft, Users } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface ChatUser {
  id: number;
  name: string;
  profilePicPath?: string | null;
  isGroup?: boolean;
}

interface Message {
  id: number;
  senderId: number;
  senderName: string;
  receiverId: number;
  receiverName: string;
  content: string;
  exchangePostId: number | null;
  createdAt: string;
}

const Chat = () => {
  const { token, name } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = location.state as { initiateChatWith?: ChatUser } | null;
  
  const [conversations, setConversations] = useState<ChatUser[]>([]);
  const [activeUser, setActiveUser] = useState<ChatUser | null>(routeState?.initiateChatWith || null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchConversations();
    // If arriving with someone to chat with, add them to the list temporarily if not present
    if (activeUser && !conversations.find(c => c.id === activeUser.id)) {
        setConversations(prev => [activeUser, ...prev.filter(c => c.id !== activeUser.id)]);
    }
  }, []);

  useEffect(() => {
    if (activeUser) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds
      return () => clearInterval(interval);
    }
  }, [activeUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/chat/conversations', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setConversations(await res.json());
    } catch (err) {
      console.error('Failed to fetch conversations', err);
    }
  };

  const fetchMessages = async () => {
    if (!activeUser) return;
    try {
      const endpoint = activeUser.isGroup 
        ? `http://localhost:8081/api/chat/room-history/${activeUser.id}` 
        : `http://localhost:8081/api/chat/history/${activeUser.id}`;
      const res = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setMessages(await res.json());
    } catch (err) {
      console.error('Failed to fetch messages', err);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeUser) return;

    try {
      const res = await fetch('http://localhost:8081/api/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiverId: activeUser.isGroup ? null : activeUser.id,
          roomId: activeUser.isGroup ? activeUser.id : null,
          content: newMessage,
          exchangePostId: null
        })
      });

      if (res.ok) {
        setNewMessage('');
        fetchMessages();
      }
    } catch (err) {
      console.error('Failed to send message', err);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Sidebar */}
      <div style={{ width: '320px', borderRight: '1px solid #e2e8f0', backgroundColor: 'white', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
              alignSelf: 'flex-start'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
          >
            <ArrowLeft size={18} />
            Return to Dashboard
          </button>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Messages</h2>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {conversations.length === 0 ? (
            <p style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>No conversations yet.</p>
          ) : (
            conversations.map(c => (
              <div 
                key={c.id} 
                onClick={() => setActiveUser(c)}
                style={{ 
                  padding: '15px 20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  cursor: 'pointer',
                  backgroundColor: activeUser?.id === c.id ? '#f1f5f9' : 'transparent',
                  borderBottom: '1px solid #f1f5f9'
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {c.profilePicPath ? 
                    <img src={`http://localhost:8081/api/admin/files/${c.profilePicPath}`} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 
                    (c.isGroup ? <Users size={20} color="#64748b" /> : <UserIcon size={20} color="#64748b" />)
                  }
                </div>
                <div style={{ fontWeight: 500, color: '#0f172a' }}>{c.name}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {activeUser ? (
          <>
            <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', backgroundColor: 'white', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{activeUser.name}</div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {messages.map(m => {
                const isMe = m.senderName === name;
                return (
                  <div key={m.id} style={{ alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
                    <div style={{ 
                      backgroundColor: isMe ? '#3b82f6' : 'white', 
                      color: isMe ? 'white' : '#0f172a',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      borderBottomRightRadius: isMe ? '2px' : '12px',
                      borderBottomLeftRadius: isMe ? '12px' : '2px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}>
                      {m.content}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px', textAlign: isMe ? 'right' : 'left' }}>
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
            <div style={{ padding: '20px', backgroundColor: 'white', borderTop: '1px solid #e2e8f0' }}>
              <form onSubmit={sendMessage} style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder="Type a message..." 
                  style={{ flex: 1, padding: '12px 16px', borderRadius: '24px', border: '1px solid #cbd5e1', outline: 'none' }}
                />
                <button type="submit" disabled={!newMessage.trim()} style={{ 
                  backgroundColor: newMessage.trim() ? '#3b82f6' : '#94a3b8', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '50%', 
                  width: '46px', 
                  height: '46px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  cursor: newMessage.trim() ? 'pointer' : 'not-allowed' 
                }}>
                  <Send size={20} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
            Select a conversation to start messaging
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;

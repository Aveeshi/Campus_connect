import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, IndianRupee, Calendar, User, MessageSquare, ArrowLeft, Trash2 } from 'lucide-react';
import CreateTaskModal from '../components/CreateTaskModal';
import { useNavigate } from 'react-router-dom';

interface Task {
  id: number;
  title: string;
  description: string;
  posterName: string;
  posterEmail: string;
  reward: number;
  deadline: string;
  status: string;
  createdAt: string;
}

const Earn = () => {
  const { token, name, role } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/tasks/open', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setTasks(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch open tasks', err);
    }
  };

  const handleDoItClick = (task: Task) => {
    if (name === task.posterName) {
      alert("This is your own task.");
      return;
    }
    
    // In actual implementation, we'd need the poster's real ID or email to start a chat. 
    // The TaskDTO currently provides posterName and posterEmail.
    // If the chat needs an ID we would either have to add it to TaskDTO or fetch it.
    // Assuming backend chat handles by email or ID, here we rely on the same structure as Market.tsx.
    
    navigate('/chat', {
      state: {
        initiateChatWith: {
          id: -1, // Use a generic/unknown ID if not in DTO, or we can update DTO if needed
          name: task.posterName,
          email: task.posterEmail,
          profilePicPath: null
        }
      }
    });
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      const res = await fetch(`http://localhost:8081/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchTasks();
      } else {
        alert("Failed to delete task.");
      }
    } catch (err) {
      console.error("Error deleting task", err);
    }
  };

  return (
    <div style={{ padding: '2rem 5%', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.5rem 0' }}>Earn Cash</h1>
          <p style={{ color: '#64748b', margin: 0 }}>Help your peers with tasks and earn rewards.</p>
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
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#10b981' }}
          >
            <Plus size={20} />
            Post a Task
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {tasks.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>No open tasks right now. Check back later or post one yourself!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                    <User size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#334155' }}>{task.posterName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{new Date(task.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
                <div style={{ backgroundColor: '#ecfdf5', color: '#059669', padding: '6px 12px', borderRadius: '20px', fontWeight: 800, fontSize: '1.1rem', display: 'flex', alignItems: 'center' }}>
                  <IndianRupee size={16} style={{ marginRight: '2px' }} />
                  {task.reward?.toLocaleString() || '10'}
                </div>
              </div>

              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '0 0 12px 0' }}>{task.title}</h3>
                
                {task.description && (
                  <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 20px 0', lineHeight: 1.5 }}>
                    {task.description}
                  </p>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontSize: '0.875rem', fontWeight: 500, marginTop: 'auto', marginBottom: '20px' }}>
                  <Calendar size={16} />
                  Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'None specified'}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => handleDoItClick(task)} 
                    disabled={name === task.posterName}
                    style={{ flex: 1, padding: '12px', borderRadius: '8px', border: name === task.posterName ? '1px solid #cbd5e1' : 'none', backgroundColor: name === task.posterName ? 'transparent' : '#10b981', color: name === task.posterName ? '#94a3b8' : 'white', fontWeight: 600, cursor: name === task.posterName ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s', boxShadow: name === task.posterName ? 'none' : '0 4px 6px -1px rgba(16, 185, 129, 0.4)' }}
                    onMouseOver={(e) => { if(name !== task.posterName) e.currentTarget.style.backgroundColor = '#059669' }}
                    onMouseOut={(e) => { if(name !== task.posterName) e.currentTarget.style.backgroundColor = '#10b981' }}
                  >
                    {name === task.posterName ? (
                      'Your Task'
                    ) : (
                      <>
                        <MessageSquare size={18} />
                        I will do it! / Chat
                      </>
                    )}
                  </button>
                  {(name === task.posterName || role === 'ADMIN') && (
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      style={{ padding: '12px', borderRadius: '8px', border: '1px solid #f87171', backgroundColor: '#fef2f2', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                      onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2' }}
                      onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fef2f2' }}
                      title="Delete Task"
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

      <CreateTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        token={token} 
        onTaskCreated={fetchTasks} 
      />
    </div>
  );
};

export default Earn;

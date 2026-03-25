import React, { useState, useEffect } from 'react';
import { Zap, Clock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Task {
  id: number;
  title: string;
  description: string;
  posterName: string;
  status: string;
  createdAt: string;
}

interface TaskFeedProps {
  readOnly?: boolean;
}

const TaskFeed: React.FC<TaskFeedProps> = ({ readOnly = false }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('http://localhost:8081/api/tasks/open', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          setTasks(await response.json());
        }
      } catch (err) {
        console.error('Failed to fetch tasks', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [token]);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Refreshing campus tasks...</div>;

  if (tasks.length === 0) return (
    <div style={{ 
      padding: '2rem', 
      textAlign: 'center', 
      background: 'rgba(255,255,255,0.4)', 
      borderRadius: '1rem',
      border: '1px dashed #cbd5e1'
    }}>
      <p style={{ color: '#64748b' }}>No active tasks found. Be the first to post!</p>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {tasks.map(task => (
        <div key={task.id} className="perk-card" style={{ 
          padding: '1.25rem', 
          borderRadius: '1rem', 
          background: 'rgba(255,255,255,0.7)',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '12px', 
            background: 'var(--primary-bg)', 
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Zap size={20} />
          </div>
          
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{task.title}</h4>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem', fontSize: '0.75rem', color: '#64748b' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><User size={12} /> {task.posterName}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {!readOnly && (
            <button className="icon-button" style={{ color: 'var(--primary)', padding: '0.5rem' }}>
              <ArrowRight size={20} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default TaskFeed;

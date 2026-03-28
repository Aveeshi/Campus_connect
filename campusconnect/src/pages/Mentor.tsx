import { useState, useEffect } from 'react';
import { PlusCircle, Link2, Users, Code, BookOpen, ArrowLeft, UserCheck, Star, GraduationCap } from 'lucide-react';
import CreateProjectModal from '../components/CreateProjectModal';
import CollaborateModal from '../components/CollaborateModal';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface LiveProject {
  id: number;
  title: string;
  description: string;
  tags: string;
  teamMembers: string;
  specializedLanguage: string;
  authorName: string;
  createdAt: string;
}

interface MentorDTO {
  id: number;
  userId: number;
  name: string;
  profilePicPath: string;
  year: string;
  branch: string;
  bio: string;
  mentoredCount: number;
  skills: string[];
}

const Mentor = () => {
    const [activeSection, setActiveSection] = useState<'selection' | 'mentor' | 'collab'>('selection');
    const [projects, setProjects] = useState<LiveProject[]>([]);
    const [mentors, setMentors] = useState<MentorDTO[]>([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { name } = useAuth();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isCollabModalOpen, setIsCollabModalOpen] = useState(false);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

    const token = localStorage.getItem('token');

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8081/api/projects', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setProjects(data);
            }
        } catch (error) {
            console.error('Failed to fetch live projects', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchMentors = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8081/api/mentors', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setMentors(data);
            }
        } catch (error) {
            console.error('Failed to fetch mentors', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            if (activeSection === 'collab') {
                fetchProjects();
            } else if (activeSection === 'mentor') {
                fetchMentors();
            }
        }
    }, [token, activeSection]);

    const handleCollaborateClick = (projectId: number) => {
        setSelectedProjectId(projectId);
        setIsCollabModalOpen(true);
    };

    const handleConnectMentor = (mentor: MentorDTO) => {
        if (name === mentor.name) {
            alert("This is your own profile.");
            return;
        }
        navigate('/chat', {
            state: {
                initiateChatWith: {
                    id: mentor.userId,
                    name: mentor.name,
                    profilePicPath: mentor.profilePicPath
                }
            }
        });
    };

    const renderSelection = () => (
        <>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 8px 0', color: '#1e293b' }}>Mentor & Collaborate</h1>
                <p style={{ margin: 0, color: '#64748b' }}>Choose how you'd like to engage with the community.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Mentor Card */}
                <div 
                    onClick={() => setActiveSection('mentor')}
                    style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgb(0 0 0 / 0.1)'; e.currentTarget.style.borderColor = '#8b5cf6'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.05)'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                >
                    <div style={{ backgroundColor: '#ede9fe', padding: '20px', borderRadius: '50%', marginBottom: '20px' }}>
                        <UserCheck size={40} color="#8b5cf6" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: '0 0 12px 0', color: '#1e293b' }}>Mentor</h2>
                    <p style={{ color: '#64748b', margin: 0, lineHeight: 1.5 }}>Connect with experienced alumni and seniors for career guidance and advice.</p>
                </div>

                {/* Collab Card */}
                <div 
                    onClick={() => setActiveSection('collab')}
                    style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgb(0 0 0 / 0.1)'; e.currentTarget.style.borderColor = '#3b82f6'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.05)'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                >
                    <div style={{ backgroundColor: '#dbeafe', padding: '20px', borderRadius: '50%', marginBottom: '20px' }}>
                        <Code size={40} color="#3b82f6" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: '0 0 12px 0', color: '#1e293b' }}>Collab</h2>
                    <p style={{ color: '#64748b', margin: 0, lineHeight: 1.5 }}>Discover live technical projects and team up with fellow students to build.</p>
                </div>
            </div>
        </>
    );

    const renderMentor = () => (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <button 
                            onClick={() => setActiveSection('selection')} 
                            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b', padding: 0 }}
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: '#1e293b' }}>Mentor Connect</h1>
                    </div>
                    <p style={{ margin: 0, color: '#64748b' }}>Find guidance from alumni and senior students.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                {mentors.map(mentor => (
                    <div key={mentor.id} style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', borderBottom: '1px solid #f1f5f9' }}>
                            <img src={mentor.profilePicPath || `https://ui-avatars.com/api/?name=${mentor.name}&background=eff6ff&color=3b82f6`} alt={mentor.name} style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '16px', border: '3px solid white', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b', margin: '0 0 4px 0' }}>{mentor.name}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.875rem', marginBottom: '12px' }}>
                                <GraduationCap size={16} />
                                <span>{mentor.year} • {mentor.branch}</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>"{mentor.bio}"</p>
                        </div>
                        <div style={{ padding: '20px', backgroundColor: '#f8fafc', flex: 1 }}>
                            <div style={{ marginBottom: '16px' }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Top Skills</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                    {mentor.skills.map((skill, idx) => (
                                        <span key={idx} style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '9999px', backgroundColor: '#e0e7ff', color: '#4f46e5', fontWeight: 500 }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontWeight: 600, fontSize: '0.9rem' }}>
                                <div style={{ backgroundColor: '#fef3c7', padding: '6px', borderRadius: '50%', display: 'flex' }}>
                                    <Star size={16} color="#d97706" fill="#d97706" />
                                </div>
                                <span>{mentor.mentoredCount} students mentored</span>
                            </div>
                        </div>
                        <div style={{ padding: '16px', backgroundColor: 'white', borderTop: '1px solid #f1f5f9' }}>
                            <button 
                                onClick={() => handleConnectMentor(mentor)}
                                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #3b82f6', backgroundColor: '#3b82f6', color: 'white', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} 
                                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#2563eb' }} 
                                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#3b82f6' }}
                            >
                                <Users size={18} />
                                Connect / Chat
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );

    const renderCollab = () => (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <button 
                            onClick={() => setActiveSection('selection')} 
                            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b', padding: 0 }}
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: '#1e293b' }}>Collaborate</h1>
                    </div>
                    <p style={{ margin: 0, color: '#64748b' }}>Discover live projects and team up with fellow students.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                        onClick={() => window.location.href='/project-dashboard'}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'white', color: '#3b82f6', border: '1px solid #3b82f6', borderRadius: '8px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                        <BookOpen size={20} /> My Applications
                    </button>
                    <button 
                        onClick={() => setIsCreateModalOpen(true)}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgb(59 130 246 / 0.3)' }}
                    >
                        <PlusCircle size={20} /> Create Project
                    </button>
                </div>
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid #e2e8f0', borderTopColor: '#3b82f6', animation: 'spin 1s linear infinite' }} />
                </div>
            ) : projects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '64px', backgroundColor: 'white', borderRadius: '16px', border: '1px dashed #cbd5e1' }}>
                    <Code size={48} color="#94a3b8" style={{ margin: '0 auto 16px auto', display: 'block' }} />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#334155', margin: '0 0 8px 0' }}>No Live Projects Yet</h3>
                    <p style={{ color: '#64748b', margin: 0 }}>Be the first to create a live project and start recruiting!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                    {projects.map(project => (
                        <div key={project.id} style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ padding: '20px', flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1e293b', margin: 0 }}>{project.title}</h3>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '4px 8px', borderRadius: '9999px', backgroundColor: '#eff6ff', color: '#3b82f6' }}>Post by: {project.authorName}</span>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: '#475569', margin: '0 0 16px 0', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{project.description}</p>
                                
                                {project.tags && (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                                        {project.tags.split(',').map((tag, idx) => (
                                            <span key={idx} style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#475569', fontWeight: 500 }}>
                                                {tag.trim()}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {project.teamMembers && (
                                    <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                        <Users size={16} color="#64748b" style={{ marginTop: '2px', flexShrink: 0 }} />
                                        <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>{project.teamMembers}</p>
                                    </div>
                                )}

                                <div style={{ backgroundColor: '#eff6ff', borderRadius: '8px', padding: '12px', borderLeft: '4px solid #3b82f6', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <Code size={18} color="#3b82f6" style={{ flexShrink: 0 }} />
                                    <div>
                                        <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Looking For</p>
                                        <p style={{ margin: 0, fontSize: '0.9rem', color: '#1e293b', fontWeight: 500 }}>{project.specializedLanguage}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ padding: '16px 20px', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                                <button
                                    onClick={() => handleCollaborateClick(project.id)}
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: 'none', backgroundColor: '#3b82f6', color: 'white', fontWeight: 600, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: 'background-color 0.2s' }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
                                >
                                    <Link2 size={18} /> Collaborate
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );

    return (
        <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
            {activeSection === 'selection' && renderSelection()}
            {activeSection === 'mentor' && renderMentor()}
            {activeSection === 'collab' && renderCollab()}

            <CreateProjectModal 
                isOpen={isCreateModalOpen} 
                onClose={() => setIsCreateModalOpen(false)} 
                token={token} 
                onProjectCreated={fetchProjects} 
            />

            <CollaborateModal 
                isOpen={isCollabModalOpen} 
                onClose={() => setIsCollabModalOpen(false)} 
                token={token} 
                projectId={selectedProjectId} 
                onSuccess={() => alert('Application submitted successfully! Track it in your Dashboard.')} 
            />
        </div>
    );
};

export default Mentor;

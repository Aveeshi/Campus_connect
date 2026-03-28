import { useState, useEffect } from 'react';
import { ArrowLeft, FileText, Check, X, Building } from 'lucide-react';

interface ProjectApplication {
  id: number;
  projectId: number;
  projectTitle: string;
  applicantId: number;
  applicantName: string;
  workDescription: string;
  resumePath: string | null;
  status: string;
  createdAt: string;
}

const ProjectDashboard = () => {
    const [applications, setApplications] = useState<ProjectApplication[]>([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem('token');

    const fetchApplications = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8081/api/projects/applications', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setApplications(data);
            }
        } catch (error) {
            console.error('Failed to fetch applications', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchApplications();
        }
    }, [token]);

    const handleAction = async (applicationId: number, action: 'accept' | 'reject') => {
        try {
            const res = await fetch(`http://localhost:8081/api/projects/applications/${applicationId}/${action}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                fetchApplications();
            } else {
                alert(`Failed to ${action} application`);
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
            <div style={{ marginBottom: '32px' }}>
                <a href="/mentor" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', textDecoration: 'none', marginBottom: '16px', fontWeight: 500, width: 'fit-content' }}>
                    <ArrowLeft size={18} /> Back to Projects
                </a>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 8px 0', color: '#1e293b' }}>Application Dashboard</h1>
                <p style={{ margin: 0, color: '#64748b' }}>Review applicants who want to collaborate on your projects.</p>
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid #e2e8f0', borderTopColor: '#3b82f6', animation: 'spin 1s linear infinite' }} />
                </div>
            ) : applications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '64px', backgroundColor: 'white', borderRadius: '16px', border: '1px dashed #cbd5e1' }}>
                    <Building size={48} color="#94a3b8" style={{ margin: '0 auto 16px auto', display: 'block' }} />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#334155', margin: '0 0 8px 0' }}>No Pending Applications</h3>
                    <p style={{ color: '#64748b', margin: 0 }}>You don't have any pending applications to review right now.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {applications.map(app => (
                        <div key={app.id} style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                                <div>
                                    <div style={{ display: 'inline-block', padding: '4px 8px', borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#475569', fontSize: '0.75rem', fontWeight: 600, marginBottom: '8px' }}>
                                        Project: {app.projectTitle}
                                    </div>
                                    <h3 style={{ margin: '0 0 12px 0', fontSize: '1.25rem', color: '#1e293b' }}>
                                        Applicant: <span style={{ color: '#3b82f6' }}>{app.applicantName}</span>
                                    </h3>
                                    
                                    <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
                                        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.875rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Work Experience</h4>
                                        <p style={{ margin: 0, fontSize: '0.95rem', color: '#334155', lineHeight: 1.6 }}>{app.workDescription}</p>
                                    </div>
                                    
                                    {app.resumePath && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: 500 }}>
                                            <FileText size={18} />
                                            <a href={`http://localhost:8081/uploads/${app.resumePath}`} target="_blank" rel="noreferrer" style={{ color: '#10b981', textDecoration: 'none' }}>
                                                View Attached Resume
                                            </a>
                                        </div>
                                    )}
                                </div>
                                
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button 
                                        onClick={() => handleAction(app.id, 'reject')}
                                        style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', backgroundColor: 'white', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '6px', cursor: 'pointer', fontWeight: 500 }}
                                    >
                                        <X size={16} /> Reject
                                    </button>
                                    <button 
                                        onClick={() => handleAction(app.id, 'accept')}
                                        style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', backgroundColor: '#10b981', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: 500 }}
                                    >
                                        <Check size={16} /> Accept (Add to Group Check)
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProjectDashboard;

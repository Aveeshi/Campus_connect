import React, { useState, useRef } from 'react';
import { X, Upload, FileText } from 'lucide-react';

interface CollaborateModalProps {
  isOpen: boolean;
  onClose: () => void;
  token: string | null;
  projectId: number | null;
  onSuccess: () => void;
}

const CollaborateModal: React.FC<CollaborateModalProps> = ({ isOpen, onClose, token, projectId, onSuccess }) => {
  const [workDescription, setWorkDescription] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !projectId) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!workDescription.trim()) {
      setError('Please provide a description of your past work.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('workDescription', workDescription);
    if (resumeFile) {
      formData.append('resume', resumeFile);
    }

    try {
      const res = await fetch(`http://localhost:8081/api/projects/${projectId}/apply`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (res.ok) {
        onSuccess();
        onClose();
        setWorkDescription('');
        setResumeFile(null);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.message || 'Failed to submit application');
      }
    } catch (err) {
      console.error('Error submitting application', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', width: '90%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>
            Apply to Collaborate
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
            <X size={24} color="#64748b" />
          </button>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '6px', marginBottom: '16px', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Work Experience / Why you? *</label>
            <textarea 
              required
              value={workDescription} 
              onChange={e => setWorkDescription(e.target.value)}
              placeholder="Describe your past work and experience in the requested field..."
              rows={4}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Resume / CV (Optional)</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              style={{ 
                border: '2px dashed #cbd5e1', 
                borderRadius: '8px', 
                padding: '20px', 
                textAlign: 'center', 
                cursor: 'pointer',
                backgroundColor: resumeFile ? '#f0fdf4' : '#f8fafc',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept=".pdf,.doc,.docx" 
                style={{ display: 'none' }} 
              />
              {resumeFile ? (
                <>
                  <FileText size={28} color="#16a34a" />
                  <span style={{ color: '#15803d', fontWeight: 500, fontSize: '0.875rem' }}>{resumeFile.name}</span>
                </>
              ) : (
                <>
                  <Upload size={28} color="#94a3b8" />
                  <span style={{ color: '#64748b', fontSize: '0.875rem' }}>Click to upload Resume (PDF, DOC)</span>
                </>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#334155', cursor: 'pointer', fontWeight: 500 }}>
              Cancel
            </button>
            <button type="submit" disabled={loading || !workDescription.trim()} style={{ padding: '10px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#3b82f6', color: 'white', cursor: 'pointer', fontWeight: 500, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CollaborateModal;

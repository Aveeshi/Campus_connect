import React, { useState, useRef } from 'react';
import { X, Upload, Calendar, Clock } from 'lucide-react';

interface CreateLostFoundPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  token: string | null;
  onPostCreated: () => void;
}

const CreateLostFoundPostModal: React.FC<CreateLostFoundPostModalProps> = ({ isOpen, onClose, token, onPostCreated }) => {
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  
  // Set default to today
  const [lostDate, setLostDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  
  // Set default to current time
  const [lostTime, setLostTime] = useState(() => {
    const today = new Date();
    return today.toTimeString().substring(0, 5); // "HH:MM"
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || !lostDate || !lostTime) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('itemName', itemName);
    formData.append('description', description);
    formData.append('lostDate', lostDate);
    // Backend expects HH:mm:ss for LocalTime ISO format if not configured nicely, appending :00 just in case
    formData.append('lostTime', lostTime.length === 5 ? `${lostTime}:00` : lostTime); 
    
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const res = await fetch('http://localhost:8081/api/lostfound/posts', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (res.ok) {
        onPostCreated();
        onClose();
        // Reset form
        setItemName('');
        setDescription('');
        setImageFile(null);
        setPreviewUrl(null);
      } else {
        console.error('Failed to create report');
      }
    } catch (err) {
      console.error('Error creating report', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', width: '90%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0, color: '#ef4444' }}>
            Report Lost Item
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
            <X size={24} color="#64748b" />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Item Name / Title *</label>
            <input 
              type="text" 
              required
              value={itemName} 
              onChange={e => setItemName(e.target.value)}
              placeholder="E.g., Black HP Laptop Charger"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}
              box-sizing="border-box"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Detailed Description</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)}
              placeholder="Brand, specific color, distinguishing marks, last seen location, etc."
              rows={3}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', resize: 'vertical' }}
              box-sizing="border-box"
            />
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Date Lost *</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="date" 
                  required
                  value={lostDate} 
                  onChange={e => setLostDate(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', fontFamily: 'inherit' }}
                  box-sizing="border-box"
                />
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Approx. Time *</label>
              <div style={{ position: 'relative' }}>
                <Clock size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="time" 
                  required
                  value={lostTime} 
                  onChange={e => setLostTime(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', fontFamily: 'inherit' }}
                  box-sizing="border-box"
                />
              </div>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155', marginBottom: '6px' }}>Reference Image</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              style={{ 
                border: '2px dashed #cbd5e1', 
                borderRadius: '8px', 
                padding: '24px', 
                textAlign: 'center', 
                cursor: 'pointer',
                backgroundColor: previewUrl ? 'transparent' : '#f8fafc',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                accept="image/*" 
                style={{ display: 'none' }} 
              />
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" style={{ width: '100%', maxHeight: '200px', objectFit: 'contain' }} />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#64748b' }}>
                  <Upload size={32} style={{ marginBottom: '8px' }} />
                  <span>Click to upload image</span>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#334155', cursor: 'pointer', fontWeight: 500 }}>
              Cancel
            </button>
            <button type="submit" disabled={loading || !itemName.trim()} style={{ padding: '10px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#ef4444', color: 'white', cursor: 'pointer', fontWeight: 500, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Submitting...' : 'Post Lost Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLostFoundPostModal;

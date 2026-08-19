import React, { useEffect, useState } from 'react';
import { FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { getProfile, updateProfile } from '../../api';

const AdminProfile = () => {
  const [form, setForm] = useState({
    name: '', yearsOfExperience: 3, journeyText: '',
    email: '', phone: '', linkedin: '', tagline: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile()
      .then((res) => setForm(res.data))
      .catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      toast.success('Profile saved!');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="admin-loading">Loading…</p>;

  return (
    <div className="admin-profile">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Profile &amp; Site Content</h1>
          <p className="admin-page-subtitle">Update the content shown across your public portfolio.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ maxWidth: 680 }}>
        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.75rem' }}>
          <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem' }}>Basic Info</h3>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input name="name" className="form-input" value={form.name} onChange={handleChange} placeholder="Your name" />
          </div>
          <div className="form-group">
            <label className="form-label">Years of Experience</label>
            <input name="yearsOfExperience" type="number" min="0" max="50" className="form-input" value={form.yearsOfExperience} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input name="tagline" className="form-input" value={form.tagline} onChange={handleChange} placeholder="Short tagline shown on hero" />
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.75rem' }}>
          <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem' }}>About / Journey</h3>
          <div className="form-group">
            <label className="form-label">Journey Text</label>
            <textarea
              name="journeyText"
              className="form-textarea"
              value={form.journeyText}
              onChange={handleChange}
              placeholder="Tell your story…"
              rows={8}
            />
            <small style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              Use new lines to separate paragraphs.
            </small>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.75rem' }}>
          <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem' }}>Contact Details</h3>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input name="email" type="email" className="form-input" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input name="phone" type="tel" className="form-input" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            <input name="linkedin" type="url" className="form-input" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/…" />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          <FiSave size={16} /> {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;

import React, { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../../api';
import './AdminSkills.css';

const EMPTY_FORM = { name: '', icon: '', iconType: 'emoji' };

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  const fetchSkills = async () => {
    try {
      const res = await getSkills();
      setSkills(res.data);
    } catch {
      toast.error('Failed to load skills');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSkills(); }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (skill) => {
    setEditingId(skill._id);
    setForm({ name: skill.name, icon: skill.icon || '', iconType: skill.iconType || 'emoji' });
    setShowModal(true);
  };

  const closeModal = () => { setShowModal(false); setEditingId(null); setForm(EMPTY_FORM); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error('Name is required');
    setSubmitting(true);
    try {
      if (editingId) {
        await updateSkill(editingId, form);
        toast.success('Skill updated');
      } else {
        await createSkill(form);
        toast.success('Skill added');
      }
      closeModal();
      fetchSkills();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await deleteSkill(id);
      toast.success('Skill deleted');
      fetchSkills();
    } catch {
      toast.error('Delete failed');
    }
  };

  const EMOJI_OPTIONS = ['🎬','✨','🎨','🎞️','🖼️','🖊️','🎵','🧊','🫐','⚡','🎯','🎥','🎭','🖥️','📱'];

  return (
    <div className="admin-skills">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Skills</h1>
          <p className="admin-page-subtitle">Add the software and tools you use.</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <FiPlus size={16} /> Add Skill
        </button>
      </div>

      {loading ? (
        <p className="admin-loading">Loading…</p>
      ) : skills.length === 0 ? (
        <div className="admin-empty"><p>No skills added yet.</p></div>
      ) : (
        <div className="admin-skills__grid">
          {skills.map((skill) => (
            <div key={skill._id} className="admin-skills__card card">
              <div className="admin-skills__card-icon">
                {skill.icon && (skill.iconType === 'base64' || skill.iconType === 'url') ? (
                  <img src={skill.icon} alt={skill.name} />
                ) : (
                  <span>{skill.icon || '⚡'}</span>
                )}
              </div>
              <p className="admin-skills__card-name">{skill.name}</p>
              <div className="admin-skills__card-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => openEdit(skill)}>
                  <FiEdit2 size={13} />
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(skill._id)}>
                  <FiTrash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="admin-modal-overlay" onClick={closeModal}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2>{editingId ? 'Edit Skill' : 'Add Skill'}</h2>
              <button onClick={closeModal} className="admin-modal__close"><FiX size={20} /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Skill Name *</label>
                <input
                  className="form-input"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Premiere Pro"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Icon Type</label>
                <select
                  className="form-select"
                  value={form.iconType}
                  onChange={(e) => setForm((p) => ({ ...p, iconType: e.target.value, icon: '' }))}
                >
                  <option value="emoji">Emoji</option>
                  <option value="url">Image URL</option>
                </select>
              </div>

              {form.iconType === 'emoji' && (
                <div className="form-group">
                  <label className="form-label">Pick Emoji</label>
                  <div className="admin-skills__emoji-grid">
                    {EMOJI_OPTIONS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        className={`admin-skills__emoji-btn${form.icon === emoji ? ' admin-skills__emoji-btn--active' : ''}`}
                        onClick={() => setForm((p) => ({ ...p, icon: emoji }))}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                  <input
                    className="form-input"
                    style={{ marginTop: '0.5rem' }}
                    value={form.icon}
                    onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                    placeholder="Or type any emoji…"
                  />
                </div>
              )}

              {form.iconType === 'url' && (
                <div className="form-group">
                  <label className="form-label">Image URL</label>
                  <input
                    className="form-input"
                    value={form.icon}
                    onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                    placeholder="https://…"
                  />
                  {form.icon && (
                    <img src={form.icon} alt="preview" style={{ marginTop: '0.5rem', height: 40 }} />
                  )}
                </div>
              )}

              <div className="admin-modal__footer">
                <button type="button" className="btn btn-ghost" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving…' : editingId ? 'Save' : 'Add Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSkills;

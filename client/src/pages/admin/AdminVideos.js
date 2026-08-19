import React, { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiLink, FiVideo, FiTag, FiImage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { getVideos, addVideo, updateVideo, deleteVideo, getCategories } from '../../api';
import './AdminVideos.css';

const EMPTY_FORM = {
  title:        '',
  description:  '',
  videoUrl:     '',
  thumbnailUrl: '',
  categoryId:   '',
};

const isValidUrl = (str) => {
  try { new URL(str); return true; } catch { return false; }
};

const AdminVideos = () => {
  const [videos,     setVideos]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [showModal,  setShowModal]  = useState(false);
  const [editingId,  setEditingId]  = useState(null);
  const [form,       setForm]       = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [videoPreview,  setVideoPreview]  = useState(false);
  const [thumbPreview,  setThumbPreview]  = useState(false);

  /* ── fetch ──────────────────────────────────────────────────────────────── */
  const fetchAll = async () => {
    try {
      const [vRes, cRes] = await Promise.all([getVideos(), getCategories()]);
      setVideos(vRes.data);
      setCategories(cRes.data);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  /* ── modal helpers ──────────────────────────────────────────────────────── */
  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setVideoPreview(false);
    setThumbPreview(false);
    setShowModal(true);
  };

  const openEdit = (video) => {
    setEditingId(video._id);
    setForm({
      title:        video.title,
      description:  video.description || '',
      videoUrl:     video.videoUrl,
      thumbnailUrl: video.thumbnailUrl || '',
      categoryId:   video.categoryId?._id || '',
    });
    setVideoPreview(false);
    setThumbPreview(false);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setVideoPreview(false);
    setThumbPreview(false);
  };

  const setField = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  /* ── submit ─────────────────────────────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim())
      return toast.error('Title is required');
    if (!form.videoUrl.trim() || !isValidUrl(form.videoUrl.trim()))
      return toast.error('A valid Cloudinary Video URL is required');
    if (!form.thumbnailUrl.trim() || !isValidUrl(form.thumbnailUrl.trim()))
      return toast.error('A valid Cloudinary Thumbnail URL is required');

    const payload = {
      title:        form.title.trim(),
      description:  form.description.trim(),
      videoUrl:     form.videoUrl.trim(),
      thumbnailUrl: form.thumbnailUrl.trim(),
      categoryId:   form.categoryId || undefined,
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateVideo(editingId, payload);
        toast.success('Video updated');
      } else {
        await addVideo(payload);
        toast.success('Video added successfully');
      }
      closeModal();
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  /* ── delete ─────────────────────────────────────────────────────────────── */
  const handleDelete = async (id) => {
    if (!window.confirm('Remove this video? Cloudinary files will NOT be deleted.')) return;
    try {
      await deleteVideo(id);
      toast.success('Video removed');
      fetchAll();
    } catch {
      toast.error('Delete failed');
    }
  };

  /* ── render ─────────────────────────────────────────────────────────────── */
  return (
    <div className="admin-videos">

      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Videos</h1>
          <p className="admin-page-subtitle">Manage your Cloudinary-hosted portfolio videos.</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <FiPlus size={16} /> Add Video
        </button>
      </div>

      {/* Workflow hint */}
      <div className="admin-videos__hint">
        <FiVideo size={16} />
        <span>
          Upload your <strong>video</strong> and <strong>thumbnail</strong> to Cloudinary
          manually, then paste both delivery URLs here. Everything plays inside your site.
        </span>
      </div>

      {/* ── Table ─────────────────────────────────────────────────────────── */}
      {loading ? (
        <p className="admin-loading">Loading…</p>
      ) : videos.length === 0 ? (
        <div className="admin-empty">
          <FiVideo size={40} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
          <p>No videos yet. Click <strong>Add Video</strong> to get started.</p>
        </div>
      ) : (
        <div className="admin-videos__table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Thumbnail</th>
                <th>Title</th>
                <th>Category</th>
                <th>Video URL</th>
                <th>Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr key={video._id}>
                  {/* Thumbnail preview column */}
                  <td>
                    {video.thumbnailUrl ? (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="admin-videos__thumb"
                      />
                    ) : (
                      <div className="admin-videos__thumb admin-videos__thumb--empty">
                        <FiImage size={18} />
                      </div>
                    )}
                  </td>
                  <td>
                    <p className="admin-videos__title">{video.title}</p>
                    {video.description && (
                      <p className="admin-videos__desc">
                        {video.description.slice(0, 50)}{video.description.length > 50 ? '…' : ''}
                      </p>
                    )}
                  </td>
                  <td>
                    {video.categoryId?.name
                      ? <span className="admin-badge"><FiTag size={11} style={{ marginRight: 4 }} />{video.categoryId.name}</span>
                      : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>—</span>
                    }
                  </td>
                  <td>
                    <a
                      href={video.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="admin-videos__url-link"
                      title={video.videoUrl}
                    >
                      <FiLink size={13} />
                      <span>{video.videoUrl.split('/').pop()}</span>
                    </a>
                  </td>
                  <td>
                    <span className="admin-videos__date">
                      {new Date(video.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric',
                      })}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => openEdit(video)} title="Edit">
                        <FiEdit2 size={14} />
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(video._id)} title="Delete">
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Add / Edit Modal ─────────────────────────────────────────────── */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={closeModal}>
          <div className="admin-modal admin-modal--lg" onClick={(e) => e.stopPropagation()}>

            <div className="admin-modal__header">
              <div>
                <h2>{editingId ? 'Edit Video' : 'Add Video'}</h2>
                <p className="admin-modal__subhead">
                  {editingId
                    ? 'Update video details, URLs, or category.'
                    : 'Paste your Cloudinary video + thumbnail URLs.'}
                </p>
              </div>
              <button onClick={closeModal} className="admin-modal__close" aria-label="Close">
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              {/* ── Title ───────────────────────────────────────────────── */}
              <div className="form-group">
                <label className="form-label" htmlFor="v-title">
                  Video Title <span style={{ color: 'var(--accent)' }}>*</span>
                </label>
                <input
                  id="v-title"
                  className="form-input"
                  value={form.title}
                  onChange={setField('title')}
                  placeholder="e.g. Naruto Edit"
                  required
                />
              </div>

              {/* ── Description ─────────────────────────────────────────── */}
              <div className="form-group">
                <label className="form-label" htmlFor="v-desc">Description</label>
                <textarea
                  id="v-desc"
                  className="form-textarea"
                  value={form.description}
                  onChange={setField('description')}
                  placeholder="e.g. Cinematic Naruto edit with colour grading…"
                  rows={2}
                />
              </div>

              {/* ── Cloudinary Video URL ─────────────────────────────────── */}
              <div className="form-group">
                <label className="form-label" htmlFor="v-url">
                  <FiVideo size={12} style={{ marginRight: 4 }} />
                  Cloudinary Video URL <span style={{ color: 'var(--accent)' }}>*</span>
                </label>
                <div className="admin-videos__url-input-wrap">
                  <FiLink className="admin-videos__url-icon" size={15} />
                  <input
                    id="v-url"
                    className="form-input admin-videos__url-input"
                    value={form.videoUrl}
                    onChange={setField('videoUrl')}
                    placeholder="https://res.cloudinary.com/…/video/upload/…/video.mp4"
                    required
                    spellCheck={false}
                  />
                </div>
                <p className="admin-videos__url-hint">
                  Upload to Cloudinary → Media Library → copy video URL.
                </p>
                {/* Video preview toggle */}
                {form.videoUrl && isValidUrl(form.videoUrl) && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <button type="button" className="btn btn-ghost btn-sm"
                      onClick={() => setVideoPreview((p) => !p)}>
                      {videoPreview ? 'Hide video preview' : 'Preview video'}
                    </button>
                    {videoPreview && (
                      <div className="admin-videos__preview-wrap" style={{ marginTop: '0.5rem' }}>
                        <video controls playsInline preload="metadata" className="admin-videos__preview-player">
                          <source src={form.videoUrl} type="video/mp4" />
                          <source src={form.videoUrl} />
                        </video>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ── Cloudinary Thumbnail URL ─────────────────────────────── */}
              <div className="form-group">
                <label className="form-label" htmlFor="v-thumb">
                  <FiImage size={12} style={{ marginRight: 4 }} />
                  Cloudinary Thumbnail URL <span style={{ color: 'var(--accent)' }}>*</span>
                </label>
                <div className="admin-videos__url-input-wrap">
                  <FiLink className="admin-videos__url-icon" size={15} />
                  <input
                    id="v-thumb"
                    className="form-input admin-videos__url-input"
                    value={form.thumbnailUrl}
                    onChange={setField('thumbnailUrl')}
                    placeholder="https://res.cloudinary.com/…/image/upload/…/thumbnail.jpg"
                    required
                    spellCheck={false}
                  />
                </div>
                <p className="admin-videos__url-hint">
                  Upload thumbnail image to Cloudinary → copy image URL.
                </p>
                {/* Thumbnail preview */}
                {form.thumbnailUrl && isValidUrl(form.thumbnailUrl) && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <button type="button" className="btn btn-ghost btn-sm"
                      onClick={() => setThumbPreview((p) => !p)}>
                      {thumbPreview ? 'Hide thumbnail preview' : 'Preview thumbnail'}
                    </button>
                    {thumbPreview && (
                      <div className="admin-videos__thumb-preview-wrap">
                        <img
                          src={form.thumbnailUrl}
                          alt="Thumbnail preview"
                          className="admin-videos__thumb-preview-img"
                          onError={(e) => { e.target.alt = 'Failed to load thumbnail'; }}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ── Category ─────────────────────────────────────────────── */}
              <div className="form-group">
                <label className="form-label" htmlFor="v-category">
                  <FiTag size={12} style={{ marginRight: 4 }} />Category
                </label>
                {categories.length === 0 ? (
                  <p className="admin-videos__url-hint" style={{ marginTop: 0 }}>
                    No categories yet — go to{' '}
                    <a href="/admin/categories" style={{ color: 'var(--accent)' }}>Categories</a>{' '}
                    to add some.
                  </p>
                ) : (
                  <select
                    id="v-category"
                    className="form-select"
                    value={form.categoryId}
                    onChange={setField('categoryId')}
                  >
                    <option value="">— No category —</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                )}
              </div>

              <div className="admin-modal__footer">
                <button type="button" className="btn btn-ghost" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving…' : editingId ? 'Save Changes' : 'Add Video'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVideos;

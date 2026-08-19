import React, { useEffect, useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../api';
import './AdminCategories.css';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setSubmitting(true);
    try {
      await createCategory({ name: newName.trim() });
      setNewName('');
      toast.success('Category created');
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditName(cat.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const saveEdit = async (id) => {
    if (!editName.trim()) return;
    try {
      await updateCategory(id, { name: editName.trim() });
      toast.success('Category updated');
      cancelEdit();
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await deleteCategory(id);
      toast.success('Category deleted');
      fetchCategories();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="admin-categories">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Categories</h1>
          <p className="admin-page-subtitle">Manage video categories used in your portfolio.</p>
        </div>
      </div>

      {/* Add form */}
      <form className="admin-categories__add card" onSubmit={handleAdd}>
        <h3>Add New Category</h3>
        <div className="admin-categories__add-row">
          <input
            className="form-input"
            placeholder="Category name (e.g. Wedding, Corporate…)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <FiPlus size={16} /> Add
          </button>
        </div>
      </form>

      {/* List */}
      {loading ? (
        <p className="admin-loading">Loading…</p>
      ) : categories.length === 0 ? (
        <div className="admin-empty"><p>No categories yet.</p></div>
      ) : (
        <div className="admin-categories__list">
          {categories.map((cat) => (
            <div key={cat._id} className="admin-categories__item card">
              {editingId === cat._id ? (
                <div className="admin-categories__edit-row">
                  <input
                    className="form-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    autoFocus
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => saveEdit(cat._id)}>
                    <FiCheck size={14} /> Save
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>
                    <FiX size={14} /> Cancel
                  </button>
                </div>
              ) : (
                <div className="admin-categories__item-row">
                  <span className="admin-categories__name">{cat.name}</span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => startEdit(cat)}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat._id)}>
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCategories;

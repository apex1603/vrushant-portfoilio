import API from './axios';

// ── Auth ──────────────────────────────────────────────────────────────────────
export const loginAdmin = (credentials) => API.post('/admin/login', credentials);

// ── Profile ───────────────────────────────────────────────────────────────────
export const getProfile = () => API.get('/profile');
export const updateProfile = (data) => API.put('/profile', data);

// ── Categories ────────────────────────────────────────────────────────────────
export const getCategories = () => API.get('/categories');
export const createCategory = (data) => API.post('/categories', data);
export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

// ── Skills ────────────────────────────────────────────────────────────────────
export const getSkills = () => API.get('/skills');
export const createSkill = (data) => API.post('/skills', data);
export const updateSkill = (id, data) => API.put(`/skills/${id}`, data);
export const deleteSkill = (id) => API.delete(`/skills/${id}`);

// ── Videos ───────────────────────────────────────────────────────────────────
// GET all videos — optional params: { category: <id> }
export const getVideos = (params) => API.get('/videos', { params });

// GET single video
export const getVideoById = (id) => API.get(`/videos/${id}`);

// POST — add video by URL (protected, admin only)
// body: { title, description, videoUrl, categoryId? }
export const addVideo = (data) => API.post('/videos', data);

// PUT — update video metadata (protected)
export const updateVideo = (id, data) => API.put(`/videos/${id}`, data);

// DELETE — remove video (protected)
export const deleteVideo = (id) => API.delete(`/videos/${id}`);

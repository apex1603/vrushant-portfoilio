import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Single public page
import Home from './pages/public/Home';

// Admin pages
import AdminLogin      from './pages/admin/AdminLogin';
import AdminLayout     from './pages/admin/AdminLayout';
import AdminDashboard  from './pages/admin/AdminDashboard';
import AdminVideos     from './pages/admin/AdminVideos';
import AdminCategories from './pages/admin/AdminCategories';
import AdminSkills     from './pages/admin/AdminSkills';
import AdminProfile    from './pages/admin/AdminProfile';

/* ── Public layout (Navbar + page + Footer) ───────────────────────────────── */
const PublicLayout = () => (
  <>
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
  </>
);

/* ── Protected route guard ────────────────────────────────────────────────── */
const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

/* ── App ──────────────────────────────────────────────────────────────────── */
const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            },
          }}
        />

        <Routes>
          {/* ── Single public page ── */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
          </Route>

          {/* ── Admin login (no shared layout) ── */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* ── Admin panel (protected) ── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin"            element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard"  element={<AdminDashboard />} />
              <Route path="/admin/videos"     element={<AdminVideos />} />
              <Route path="/admin/categories" element={<AdminCategories />} />
              <Route path="/admin/skills"     element={<AdminSkills />} />
              <Route path="/admin/profile"    element={<AdminProfile />} />
            </Route>
          </Route>

          {/* ── Catch-all ── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
);

export default App;

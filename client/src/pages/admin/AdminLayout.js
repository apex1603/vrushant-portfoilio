import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FiVideo, FiTag, FiStar, FiUser, FiLogOut,
  FiMenu, FiX, FiHome,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';
import './AdminLayout.css';

const nav = [
  { to: '/admin/dashboard', icon: <FiHome size={18} />, label: 'Dashboard' },
  { to: '/admin/videos', icon: <FiVideo size={18} />, label: 'Videos' },
  { to: '/admin/categories', icon: <FiTag size={18} />, label: 'Categories' },
  { to: '/admin/skills', icon: <FiStar size={18} />, label: 'Skills' },
  { to: '/admin/profile', icon: <FiUser size={18} />, label: 'Profile' },
];

const AdminLayout = () => {
  const { logout, admin } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      <aside className={`admin-sidebar${sidebarOpen ? ' admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__header">
          <span className="admin-sidebar__logo">VS<span>.</span></span>
          <button
            className="admin-sidebar__close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="admin-sidebar__nav">
          {nav.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `admin-sidebar__link${isActive ? ' admin-sidebar__link--active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button className="admin-sidebar__logout" onClick={handleLogout}>
          <FiLogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="admin-layout__overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Main ────────────────────────────────────────────────────────────── */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-topbar__burger"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <FiMenu size={22} />
          </button>
          <div className="admin-topbar__right">
            <button
              className="navbar__theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
            >
              {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
            </button>
            <span className="admin-topbar__email">{admin?.email}</span>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiVideo, FiTag, FiStar, FiUser, FiArrowRight } from 'react-icons/fi';
import { getVideos, getCategories, getSkills } from '../../api';
import './AdminDashboard.css';

const StatCard = ({ icon, label, value, to, color }) => (
  <Link to={to} className="admin-stat-card" style={{ '--card-color': color }}>
    <div className="admin-stat-card__icon">{icon}</div>
    <div className="admin-stat-card__info">
      <span className="admin-stat-card__value">{value}</span>
      <span className="admin-stat-card__label">{label}</span>
    </div>
    <FiArrowRight className="admin-stat-card__arrow" size={16} />
  </Link>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({ videos: 0, bestWork: 0, categories: 0, skills: 0 });

  useEffect(() => {
    Promise.all([getVideos(), getCategories(), getSkills()]).then(
      ([vRes, cRes, sRes]) => {
        const videos = vRes.data;
        setStats({
          videos: videos.length,
          bestWork: videos.filter((v) => v.isBestWork).length,
          categories: cRes.data.length,
          skills: sRes.data.length,
        });
      }
    ).catch(console.error);
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <h1 className="admin-page-title">Dashboard</h1>
        <p className="admin-page-subtitle">Welcome back, here's a quick overview.</p>
      </div>

      <div className="admin-dashboard__stats">
        <StatCard icon={<FiVideo size={22} />} label="Total Videos" value={stats.videos} to="/admin/videos" color="#f59e0b" />
        <StatCard icon={<FiStar size={22} />} label="Best Work" value={stats.bestWork} to="/admin/videos" color="#6366f1" />
        <StatCard icon={<FiTag size={22} />} label="Categories" value={stats.categories} to="/admin/categories" color="#10b981" />
        <StatCard icon={<FiUser size={22} />} label="Skills" value={stats.skills} to="/admin/skills" color="#f43f5e" />
      </div>

      <div className="admin-dashboard__quick">
        <h2 className="admin-dashboard__quick-title">Quick Actions</h2>
        <div className="admin-dashboard__actions">
          <Link to="/admin/videos" className="btn btn-primary"><FiVideo size={15} /> Manage Videos</Link>
          <Link to="/admin/categories" className="btn btn-outline"><FiTag size={15} /> Manage Categories</Link>
          <Link to="/admin/skills" className="btn btn-outline"><FiStar size={15} /> Manage Skills</Link>
          <Link to="/admin/profile" className="btn btn-outline"><FiUser size={15} /> Edit Profile</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

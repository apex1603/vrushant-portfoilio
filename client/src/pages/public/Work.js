import React, { useEffect, useState } from 'react';
import { getVideos, getCategories } from '../../api';
import VideoCard from '../../components/VideoCard';
import Preloader from '../../components/Preloader';
import './Work.css';

const Work = () => {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [videosRes, catsRes] = await Promise.all([
          getVideos(),
          getCategories(),
        ]);
        setVideos(videosRes.data);
        setCategories(catsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Preloader />;

  const filtered =
    activeCategory === 'all'
      ? videos
      : videos.filter((v) => v.categoryId?._id === activeCategory);

  return (
    <div className="work">
      <section className="section work__hero">
        <div className="container">
          <p className="section-tag fade-in-up stagger-1">Portfolio</p>
          <h1 className="section-title fade-in-up stagger-2">My Work</h1>
          <p className="section-subtitle fade-in-up stagger-3">
            Browse through my projects — filtered by category.
          </p>

          {/* Category filter tabs */}
          <div className="work__filters fade-in-up stagger-4">
            <button
              className={`work__filter-btn${activeCategory === 'all' ? ' work__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                className={`work__filter-btn${activeCategory === cat._id ? ' work__filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat._id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Video grid */}
          {filtered.length > 0 ? (
            <div className="grid-auto work__grid">
              {filtered.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          ) : (
            <div className="work__empty">
              <p>No videos in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Work;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiLinkedin } from 'react-icons/fi';
import { getProfile } from '../../api';
import Preloader from '../../components/Preloader';
import './About.css';

const About = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then((res) => setProfile(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Preloader />;

  const paragraphs = (profile?.journeyText || '')
    .split('\n')
    .filter((p) => p.trim());

  return (
    <div className="about">
      <section className="section about__hero">
        <div className="container">
          <p className="section-tag fade-in-up stagger-1">My Story</p>
          <h1 className="section-title fade-in-up stagger-2">
            About Me
          </h1>
        </div>
      </section>

      <section className="section-sm about__content">
        <div className="container">
          <div className="about__grid">
            {/* Left — Journey text */}
            <div className="about__text">
              {paragraphs.length > 0 ? (
                paragraphs.map((p, i) => (
                  <p key={i} className="about__para fade-in-up" style={{ animationDelay: `${0.1 * i}s` }}>
                    {p}
                  </p>
                ))
              ) : (
                <p className="about__para">
                  I'm {profile?.name}, a passionate video editor with {profile?.yearsOfExperience || 3} years of
                  professional experience crafting compelling visual stories across various genres — from intimate
                  wedding films to high-energy reels and cinematic music videos.
                </p>
              )}

              <div className="about__cta">
                <Link to="/work" className="btn btn-primary">
                  View My Work <FiArrowRight size={15} />
                </Link>
                {profile?.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <FiLinkedin size={15} /> LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* Right — Stats card */}
            <div className="about__sidebar">
              <div className="about__stats-card card">
                <div className="about__stat-item">
                  <span className="about__stat-num">{profile?.yearsOfExperience || 3}+</span>
                  <span className="about__stat-label">Years of Experience</span>
                </div>
                <div className="about__stat-item">
                  <span className="about__stat-num">50+</span>
                  <span className="about__stat-label">Projects Completed</span>
                </div>
                <div className="about__stat-item">
                  <span className="about__stat-num">5+</span>
                  <span className="about__stat-label">Content Categories</span>
                </div>
              </div>

              <div className="about__contact-card card">
                <h3>Let's Connect</h3>
                <p>{profile?.email}</p>
                <p>+91 {profile?.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

import React, { useEffect, useState } from 'react';
import { getSkills } from '../../api';
import Preloader from '../../components/Preloader';
import './Skills.css';

// ── Fallback SVG logos (rendered inline when no icon stored) ──────────────────
const FALLBACK_LOGOS = {
  'ADOBE PREMIERE PRO': (
    <svg viewBox="0 0 240 234" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="234" rx="20" fill="#E77BF3"/>
      <path d="M53.07 174.68V62.16h43.44c9.88 0 18.56 2.2 26.04 6.6 7.48 4.32 13.28 10.44 17.4 18.36 4.2 7.92 6.3 17.04 6.3 27.36v8.28c0 10.4-2.1 19.56-6.3 27.48-4.12 7.92-9.96 14.04-17.52 18.36-7.48 4.24-16.2 6.4-26.16 6.48H53.07zm27.12-91.44v70.56H95.8c8.6 0 15.16-2.8 19.68-8.4 4.6-5.6 6.92-13.64 6.96-24.12v-8.64c0-10.8-2.24-19-6.72-24.6-4.48-5.6-11.04-8.8-19.68-8.8H80.19zm88.7 91.44V93.88H195v80.8h-26.11zm13.2-94.8c-4 0-7.28-1.24-9.84-3.72-2.56-2.56-3.84-5.76-3.84-9.6 0-3.76 1.28-6.92 3.84-9.48 2.56-2.56 5.84-3.84 9.84-3.84 4.08 0 7.4 1.28 9.96 3.84 2.56 2.56 3.84 5.72 3.84 9.48 0 3.84-1.28 7.04-3.84 9.6-2.56 2.48-5.88 3.72-9.96 3.72z" fill="#fff"/>
    </svg>
  ),
  'DAVINCI RESOLVE': (
    <svg viewBox="0 0 240 234" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="234" rx="20" fill="#161616"/>
      <circle cx="120" cy="117" r="70" fill="none" stroke="#E8272A" strokeWidth="8"/>
      <circle cx="120" cy="117" r="44" fill="#E8272A"/>
      <circle cx="120" cy="117" r="22" fill="#161616"/>
      <path d="M120 47v140M50 117h140" stroke="#E8272A" strokeWidth="4" strokeDasharray="8 6"/>
    </svg>
  ),
  'CAPCUT': (
    <svg viewBox="0 0 240 234" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="234" rx="20" fill="#000"/>
      <text x="120" y="130" fontFamily="Arial Black,Arial,sans-serif" fontSize="64" fontWeight="900" textAnchor="middle" fill="#fff">Cap</text>
      <text x="120" y="180" fontFamily="Arial Black,Arial,sans-serif" fontSize="44" fontWeight="700" textAnchor="middle" fill="#00D4FF">Cut</text>
      <rect x="60" y="105" width="120" height="5" rx="2.5" fill="#00D4FF"/>
    </svg>
  ),
  'ADOBE AFTER EFFECTS': (
    <svg viewBox="0 0 240 234" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="234" rx="20" fill="#9999FF"/>
      <path d="M66.9 174.68l38.4-112.52h22.44l38.52 112.52h-26.4l-7.68-25.08H100.5l-7.56 25.08H66.9zm39.72-44.28h26.64l-13.32-44.04-13.32 44.04z" fill="#fff"/>
    </svg>
  ),
};

// ── Colour accents per tool (used for card hover glow) ────────────────────────
const SKILL_COLORS = {
  'ADOBE PREMIERE PRO':   '#E77BF3',
  'DAVINCI RESOLVE':      '#E8272A',
  'CAPCUT':               '#00D4FF',
  'ADOBE AFTER EFFECTS':  '#9999FF',
};

const getColor = (name) => SKILL_COLORS[name] || 'var(--accent)';

// ── SkillCard ─────────────────────────────────────────────────────────────────
const SkillCard = ({ skill }) => {
  const nameUpper = skill.name.toUpperCase();
  const accentColor = getColor(nameUpper);
  const fallback = FALLBACK_LOGOS[nameUpper];

  const renderIcon = () => {
    // URL or base64 stored icon → render as <img>
    if (skill.icon && (skill.iconType === 'url' || skill.iconType === 'base64')) {
      // If it's an SVG data URI we can use it directly in an img tag
      return (
        <img
          src={skill.icon}
          alt={`${nameUpper} logo`}
          className="skill-card__logo-img"
        />
      );
    }
    // Inline SVG fallback
    if (fallback) {
      return <span className="skill-card__logo-svg">{fallback}</span>;
    }
    // Last resort: emoji
    return <span className="skill-card__emoji">{skill.icon || '⚡'}</span>;
  };

  return (
    <div
      className="skill-card"
      style={{ '--skill-color': accentColor }}
    >
      <div className="skill-card__icon-wrap">
        {renderIcon()}
      </div>
      <h3 className="skill-card__name">{nameUpper}</h3>
    </div>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────
const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkills()
      .then((res) => setSkills(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Preloader />;

  return (
    <div className="skills-page">
      <section className="section">
        <div className="container">
          <p className="section-tag fade-in-up stagger-1">Toolkit</p>
          <h1 className="section-title fade-in-up stagger-2">Skills &amp; Software</h1>
          <p className="section-subtitle fade-in-up stagger-3">
            The tools I use to bring creative visions to life.
          </p>

          {skills.length > 0 ? (
            <div className="skills-page__grid">
              {skills.map((skill, i) => (
                <div
                  key={skill._id}
                  className="fade-in-up"
                  style={{ animationDelay: `${0.1 * i}s`, opacity: 0 }}
                >
                  <SkillCard skill={skill} />
                </div>
              ))}
            </div>
          ) : (
            <p className="skills-page__empty">Skills will be listed here soon.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Skills;

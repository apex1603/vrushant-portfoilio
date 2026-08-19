import React, { useEffect, useState } from 'react';
import {
  FiArrowRight, FiMail, FiPhone, FiLinkedin,
  FiSend, FiChevronDown, FiVideo, FiGrid,
} from 'react-icons/fi';
import { getProfile, getVideos, getSkills, getCategories } from '../../api';
import VideoCard from '../../components/VideoCard';
import Preloader from '../../components/Preloader';
import './Home.css';

/* ─────────────────────────────────────────────────────────────────────────────
   SKILLS — official logos via Wikimedia CDN
───────────────────────────────────────────────────────────────────────────── */
const SKILL_META = {
  'ADOBE PREMIERE PRO': {
    color: '#EA77FF',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg',
    bg: '#1a0022',
  },
  'DAVINCI RESOLVE': {
    color: '#E8272A',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/90/DaVinci_Resolve_17_logo.svg',
    bg: '#1a0000',
  },
  'CAPCUT': {
    color: '#ffffff',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Capcut-logo.svg',
    bg: '#111111',
  },
  'ADOBE AFTER EFFECTS': {
    color: '#9999FF',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg',
    bg: '#0a0028',
  },
};

const SkillCard = ({ skill }) => {
  const nameUpper = skill.name.toUpperCase();
  const meta      = SKILL_META[nameUpper] || { color: '#f59e0b', bg: '#1a1400', logoUrl: '' };
  const [imgErr, setImgErr] = useState(false);
  return (
    <div className="sp-skill-card" style={{ '--sc': meta.color }}>
      <div className="sp-skill-card__logo-wrap" style={{ background: meta.bg }}>
        {!imgErr && meta.logoUrl ? (
          <img src={meta.logoUrl} alt={nameUpper} className="sp-skill-card__logo" onError={() => setImgErr(true)} />
        ) : (
          <span className="sp-skill-card__badge" style={{ background: meta.color, color: '#000' }}>
            {nameUpper.charAt(0)}
          </span>
        )}
      </div>
      <p className="sp-skill-card__name">{nameUpper}</p>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   CATEGORY CARD
   Gradient palette — cycles through 8 premium gradient pairs.
───────────────────────────────────────────────────────────────────────────── */
const GRADIENTS = [
  ['#f59e0b', '#ef4444'],   // amber → red
  ['#6366f1', '#8b5cf6'],   // indigo → violet
  ['#10b981', '#059669'],   // emerald
  ['#3b82f6', '#6366f1'],   // blue → indigo
  ['#f43f5e', '#ec4899'],   // rose → pink
  ['#f97316', '#f59e0b'],   // orange → amber
  ['#06b6d4', '#3b82f6'],   // cyan → blue
  ['#a855f7', '#6366f1'],   // purple → indigo
];

const getGradient = (index) => GRADIENTS[index % GRADIENTS.length];

const CategoryCard = ({ category, index, isActive, onClick }) => {
  const [g1, g2] = getGradient(index);
  return (
    <button
      className={`cat-card${isActive ? ' cat-card--active' : ''}`}
      onClick={onClick}
      style={{ '--g1': g1, '--g2': g2 }}
      aria-pressed={isActive}
    >
      {/* gradient background layers */}
      <span className="cat-card__bg"      aria-hidden="true" />
      <span className="cat-card__glow"    aria-hidden="true" />
      <span className="cat-card__shimmer" aria-hidden="true" />

      <span className="cat-card__content">
        <span className="cat-card__name">{category.name}</span>
        <span className="cat-card__count">
          {category.videoCount !== undefined ? `${category.videoCount} video${category.videoCount !== 1 ? 's' : ''}` : 'View all'}
        </span>
      </span>

      {/* active tick */}
      {isActive && <span className="cat-card__tick" aria-hidden="true">✓</span>}
    </button>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN SINGLE-PAGE COMPONENT
───────────────────────────────────────────────────────────────────────────── */
const Home = () => {
  const [profile,        setProfile]        = useState(null);
  const [videos,         setVideos]          = useState([]);
  const [categories,     setCategories]      = useState([]);
  const [skills,         setSkills]          = useState([]);
  const [activeCategory, setActiveCategory]  = useState('all');  // 'all' or category _id string
  const [contactForm,    setContactForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSent,    setContactSent]     = useState(false);
  const [loading,        setLoading]         = useState(true);

  useEffect(() => {
    Promise.all([getProfile(), getVideos(), getCategories(), getSkills()])
      .then(([pRes, vRes, cRes, sRes]) => {
        const allVideos = vRes.data;
        setProfile(pRes.data);
        setVideos(allVideos);
        setSkills(sRes.data);

        // Attach video count to each category for display
        const cats = cRes.data.map((cat) => ({
          ...cat,
          videoCount: allVideos.filter((v) => v.categoryId?._id === cat._id).length,
        }));
        setCategories(cats);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  };

  // ── WhatsApp config ─────────────────────────────────────────────────────
  // Change this number to update your WhatsApp redirect target.
  // Format: country code + number, NO spaces, NO + sign, NO dashes.
  // Example: India +91 9904184708 → "919904184708"
  const WHATSAPP_NUMBER = '919904184708';

  const handleContact = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = contactForm;

    const text =
      `Hello, I would like to discuss a video editing project.\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject || 'Portfolio Enquiry'}\n\n` +
      `Message:\n${message}`;

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setContactSent(true);
  };

  if (loading) return <Preloader />;

  const journeyParagraphs = (profile?.journeyText || '').split('\n').filter((p) => p.trim());

  // Videos currently visible based on active category filter
  const displayedVideos =
    activeCategory === 'all'
      ? videos
      : videos.filter((v) => v.categoryId?._id === activeCategory);

  const activeCategoryName =
    activeCategory === 'all'
      ? null
      : categories.find((c) => c._id === activeCategory)?.name;

  return (
    <div className="sp">

      {/* ══════════════════════════════════════════════════════════════════════
          § 1  HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="home" className="sp__hero">
        <div className="sp__hero-bg" aria-hidden="true">
          <div className="sp__orb sp__orb--1" />
          <div className="sp__orb sp__orb--2" />
        </div>

        <div className="container sp__hero-inner">
          <div className="sp__hero-content">
            <p className="section-tag fade-in-up stagger-1">Video Editor</p>
            <h1 className="sp__name fade-in-up stagger-2">{profile?.name || 'Vrushant Sheldiya'}</h1>
            <p className="sp__tagline fade-in-up stagger-3">
              {profile?.tagline || 'Crafting stories through the lens of creativity.'}
            </p>

            <div className="sp__stats fade-in-up stagger-4">
              <div className="sp__stat">
                <span className="sp__stat-num">{profile?.yearsOfExperience ?? 3}+</span>
                <span className="sp__stat-label">Years of Experience</span>
              </div>
              <div className="sp__stat-sep" />
              <div className="sp__stat">
                <span className="sp__stat-num">100+</span>
                <span className="sp__stat-label">Projects Completed</span>
              </div>
            </div>

            <div className="sp__hero-btns fade-in-up stagger-5">
              <button className="btn btn-primary" onClick={() => scrollTo('work')}>
                View My Work <FiArrowRight size={16} />
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
                Get In Touch
              </button>
            </div>
          </div>
        </div>

        <button className="sp__scroll-hint" onClick={() => scrollTo('about')} aria-label="Scroll down">
          <FiChevronDown size={22} />
        </button>
      </section>

      {/* ── Contact strip ────────────────────────────────────────────────── */}
      <div className="sp__strip">
        <div className="container sp__strip-inner">
          <a href={`mailto:${profile?.email}`} className="sp__strip-link">
            <FiMail size={15} />{profile?.email || 'vrushantsheldiya@gmail.com'}
          </a>
          <span className="sp__strip-sep" />
          <a href={`tel:${profile?.phone}`} className="sp__strip-link">
            <FiPhone size={15} />+91 {profile?.phone || '9904184708'}
          </a>
          <span className="sp__strip-sep" />
          <a href={profile?.linkedin} target="_blank" rel="noreferrer" className="sp__strip-link">
            <FiLinkedin size={15} />LinkedIn
          </a>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          § 2  ABOUT
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="about" className="section sp__about">
        <div className="container">
          <p className="section-tag fade-in-up">My Story</p>
          <h2 className="section-title fade-in-up">About Me</h2>

          <div className="sp__about-grid">
            <div className="sp__about-text">
              {journeyParagraphs.length > 0 ? (
                journeyParagraphs.map((para, i) => <p key={i} className="sp__about-para">{para}</p>)
              ) : (
                <p className="sp__about-para">
                  I'm {profile?.name || 'Vrushant Sheldiya'}, a passionate video editor with{' '}
                  {profile?.yearsOfExperience ?? 3} years of professional experience crafting
                  compelling visual stories across weddings, corporate films, YouTube content,
                  reels, and music videos.
                </p>
              )}
              <div className="sp__about-btns">
                <button className="btn btn-primary" onClick={() => scrollTo('work')}>
                  View My Work <FiArrowRight size={15} />
                </button>
                {profile?.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                    <FiLinkedin size={15} /> LinkedIn
                  </a>
                )}
              </div>
            </div>

            <div className="sp__about-sidebar">
              <div className="card sp__about-stats">
                {[[profile?.yearsOfExperience ?? 3, 'Years of Experience'], ['100+', 'Projects Completed'], ['5+', 'Content Categories']].map(([num, label]) => (
                  <div key={label} className="sp__about-stat">
                    <span className="sp__about-stat-num">{typeof num === 'number' ? `${num}+` : num}</span>
                    <span className="sp__about-stat-label">{label}</span>
                  </div>
                ))}
              </div>
              <div className="card sp__about-contact-card">
                <h4>Let's Connect</h4>
                <p><FiMail size={13} style={{ marginRight: 6 }} />{profile?.email}</p>
                <p><FiPhone size={13} style={{ marginRight: 6 }} />+91 {profile?.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          § 3  WORK / PORTFOLIO
          — Category cards grid (click to filter)
          — Video grid (filtered by active category)
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="work" className="section sp__work">
        <div className="container">
          <p className="section-tag">Portfolio</p>
          <h2 className="section-title">My Work</h2>
          <p className="section-subtitle">
            Browse by category — click a card to filter, or view all videos at once.
          </p>

          {/* ── Category cards ─────────────────────────────────────────── */}
          {categories.length > 0 && (
            <div className="sp__cat-grid">
              {/* "All Videos" card */}
              <button
                className={`cat-card cat-card--all${activeCategory === 'all' ? ' cat-card--active' : ''}`}
                onClick={() => setActiveCategory('all')}
                aria-pressed={activeCategory === 'all'}
                style={{ '--g1': '#f59e0b', '--g2': '#f97316' }}
              >
                <span className="cat-card__bg"   aria-hidden="true" />
                <span className="cat-card__glow"  aria-hidden="true" />
                <span className="cat-card__content">
                  <FiGrid size={20} className="cat-card__all-icon" />
                  <span className="cat-card__name">All Videos</span>
                  <span className="cat-card__count">{videos.length} video{videos.length !== 1 ? 's' : ''}</span>
                </span>
                {activeCategory === 'all' && <span className="cat-card__tick" aria-hidden="true">✓</span>}
              </button>

              {categories.map((cat, i) => (
                <CategoryCard
                  key={cat._id}
                  category={cat}
                  index={i + 1}               /* +1 so index 0 (amber) is reserved for "All" */
                  isActive={activeCategory === cat._id}
                  onClick={() => setActiveCategory(activeCategory === cat._id ? 'all' : cat._id)}
                />
              ))}
            </div>
          )}

          {/* ── Active filter label ─────────────────────────────────────── */}
          {activeCategoryName && (
            <div className="sp__active-filter">
              <span>Showing: <strong>{activeCategoryName}</strong></span>
              <button className="sp__clear-filter" onClick={() => setActiveCategory('all')}>
                ✕ Clear filter
              </button>
            </div>
          )}

          {/* ── Video grid ─────────────────────────────────────────────── */}
          {displayedVideos.length > 0 ? (
            <div className="grid-auto sp__video-grid">
              {displayedVideos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          ) : (
            <div className="sp__work-empty">
              <FiVideo size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
              <p>
                {activeCategory === 'all'
                  ? 'No videos added yet. Check back soon!'
                  : `No videos in "${activeCategoryName}" yet.`}
              </p>
              {activeCategory !== 'all' && (
                <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => setActiveCategory('all')}>
                  View all videos
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          § 4  SKILLS
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="skills" className="section sp__skills">
        <div className="container">
          <p className="section-tag">Toolkit</p>
          <h2 className="section-title">Skills &amp; Software</h2>
          <p className="section-subtitle">The tools I use to bring creative visions to life.</p>

          <div className="sp__skills-grid">
            {(skills.length > 0 ? skills : Object.keys(SKILL_META).map((name) => ({ _id: name, name }))).map((skill, i) => (
              <div key={skill._id} className="fade-in-up" style={{ animationDelay: `${0.1 * i}s`, opacity: 0 }}>
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          § 5  CONTACT
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="section sp__contact">
        <div className="container">
          <p className="section-tag">Get In Touch</p>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">Have a project in mind? Let's talk.</p>

          <div className="sp__contact-grid">
            <div className="sp__contact-info">
              <h3 className="sp__contact-heading">Let's work together</h3>
              <p className="sp__contact-text">
                I'm always open to new collaborations, interesting projects, and exciting
                creative challenges. Drop me a message and I'll get back to you as soon as possible.
              </p>
              <div className="sp__contact-details">
                {[
                  { icon: <FiMail size={18} />,     href: `mailto:${profile?.email}`,  label: 'Email',    val: profile?.email || 'vrushantsheldiya@gmail.com' },
                  { icon: <FiPhone size={18} />,    href: `tel:${profile?.phone}`,     label: 'Phone',    val: `+91 ${profile?.phone || '9904184708'}` },
                  { icon: <FiLinkedin size={18} />, href: profile?.linkedin,           label: 'LinkedIn', val: 'View Profile', external: true },
                ].map(({ icon, href, label, val, external }) => (
                  <a key={label} href={href} className="sp__contact-detail" {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    <span className="sp__contact-detail-icon">{icon}</span>
                    <div>
                      <span className="sp__contact-detail-label">{label}</span>
                      <span className="sp__contact-detail-val">{val}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <form className="card sp__contact-form" onSubmit={handleContact}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="c-name">Your Name</label>
                  <input id="c-name" type="text" className="form-input" placeholder="John Doe"
                    value={contactForm.name} required onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" className="form-input" placeholder="john@example.com"
                    value={contactForm.email} required onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="c-subject">Subject</label>
                <input id="c-subject" type="text" className="form-input" placeholder="Project enquiry…"
                  value={contactForm.subject} onChange={(e) => setContactForm((p) => ({ ...p, subject: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="c-message">Message</label>
                <textarea id="c-message" className="form-textarea" rows={5} placeholder="Tell me about your project…"
                  value={contactForm.message} required onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))} />
              </div>
              <button type="submit" className="btn btn-primary sp__contact-submit">
                <FiSend size={15} />
                {contactSent ? 'Opening WhatsApp…' : 'Send on WhatsApp'}
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

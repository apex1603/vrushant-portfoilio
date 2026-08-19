import React, { useEffect, useState } from 'react';
import { FiMail, FiPhone, FiLinkedin, FiSend } from 'react-icons/fi';
import { getProfile } from '../../api';
import './Contact.css';

const Contact = () => {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(''); // 'sending' | 'sent' | 'error'

  useEffect(() => {
    getProfile()
      .then((res) => setProfile(res.data))
      .catch(console.error);
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build a mailto link — no backend email server needed
    const mailto = `mailto:${profile?.email || 'vrushantsheldiya@gmail.com'}?subject=${encodeURIComponent(form.subject || 'Portfolio Enquiry')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.location.href = mailto;
    setStatus('sent');
  };

  return (
    <div className="contact-page">
      <section className="section">
        <div className="container">
          <p className="section-tag fade-in-up stagger-1">Get In Touch</p>
          <h1 className="section-title fade-in-up stagger-2">Contact</h1>
          <p className="section-subtitle fade-in-up stagger-3">
            Have a project in mind? Let's talk.
          </p>

          <div className="contact-page__grid">
            {/* Info */}
            <div className="contact-page__info fade-in-up stagger-4">
              <h2 className="contact-page__info-heading">Let's work together</h2>
              <p className="contact-page__info-text">
                I'm always open to new collaborations, interesting projects, and exciting
                creative challenges. Drop me a message and I'll get back to you as soon as
                possible.
              </p>

              <div className="contact-page__details">
                <a href={`mailto:${profile?.email}`} className="contact-page__detail">
                  <span className="contact-page__detail-icon"><FiMail size={18} /></span>
                  <div>
                    <span className="contact-page__detail-label">Email</span>
                    <span className="contact-page__detail-value">{profile?.email || 'vrushantsheldiya@gmail.com'}</span>
                  </div>
                </a>
                <a href={`tel:${profile?.phone}`} className="contact-page__detail">
                  <span className="contact-page__detail-icon"><FiPhone size={18} /></span>
                  <div>
                    <span className="contact-page__detail-label">Phone</span>
                    <span className="contact-page__detail-value">+91 {profile?.phone || '9904184708'}</span>
                  </div>
                </a>
                <a href={profile?.linkedin} target="_blank" rel="noreferrer" className="contact-page__detail">
                  <span className="contact-page__detail-icon"><FiLinkedin size={18} /></span>
                  <div>
                    <span className="contact-page__detail-label">LinkedIn</span>
                    <span className="contact-page__detail-value">View Profile</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Form */}
            <form className="contact-page__form card fade-in-up stagger-5" onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    id="name" name="name" type="text"
                    className="form-input" placeholder="John Doe"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email" name="email" type="email"
                    className="form-input" placeholder="john@example.com"
                    value={form.email} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject" name="subject" type="text"
                  className="form-input" placeholder="Project enquiry..."
                  value={form.subject} onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message" name="message"
                  className="form-textarea" placeholder="Tell me about your project..."
                  value={form.message} onChange={handleChange}
                  rows={5} required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <FiSend size={16} />
                {status === 'sent' ? 'Email client opened!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

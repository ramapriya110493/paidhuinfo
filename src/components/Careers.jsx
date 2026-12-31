import React, { useState } from 'react';
import './PaidhuCareers.css';
import './PaidhuNewsroom.css';
import { sendToPaidhuEmail } from '../utils/sendToPaidhuEmail';
import { 
  ChevronDown, 
  ChevronRight, 
  Briefcase, 
  MapPin, 
  Clock, 
  Award,
  ShieldCheck, 
  HeartHandshake, 
  Users, 
  Sparkles, 
  X, 
  CheckCircle2, 
  ArrowRight,
  Upload,
  FileText
} from 'lucide-react';

export const Careers = ({ onNavigateHome, onNavigateNewsroom, onOpenContact, onOpenVision }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    linkedin: '',
    notes: ''
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [isDraggingResume, setIsDraggingResume] = useState(false);

  const handleResumeSelect = (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Please upload a resume file smaller than 5 MB.');
      return;
    }
    setResumeFile(file);
  };

  // Newsletter state
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const email = emailInput.trim();
    if (!email) return;
    try {
      await sendToPaidhuEmail('New Newsletter Subscription (Careers)', {
        email,
        source: 'Careers Footer Newsletter',
      });
      setSubscribed(true);
      setTimeout(() => {
        setEmailInput('');
        setSubscribed(false);
      }, 3500);
    } catch {
      alert('Could not subscribe right now. Please email info@paidhu.com.');
    }
  };

  const jobListings = [
    {
      id: 1,
      title: 'E-Commerce Executive',
      department: 'E-Commerce & Digital',
      deptKey: 'ecommerce',
      brand: 'Paidhu Group & Floffi D2C',
      location: 'Coimbatore / Chennai / Hybrid',
      type: 'Full-time • E-Commerce & Marketplace Operations',
      experience: 'Min 2 Years Experience',
      description: 'Lead marketplace operations across Amazon, Flipkart, Blinkit/Quick Commerce, and brand D2C stores. Responsible for listing optimization, product cataloging, inventory forecasting, order fulfillment tracking, and campaign performance to scale digital revenue.'
    },
    {
      id: 2,
      title: 'Social Media Executive',
      department: 'Brand Marketing & Social Media',
      deptKey: 'marketing',
      brand: 'Paidhu Creative & Brand Studio',
      location: 'Chennai / Coimbatore / Remote Hybrid',
      type: 'Full-time • Social Media & Content Strategy',
      experience: 'Min 2 Years Experience',
      description: 'Drive Paidhu’s digital brand voice, visual storytelling, and community engagement across Instagram, LinkedIn, YouTube, and digital platforms. Develop monthly content calendars, coordinate photography and video reels, engage followers, and track campaign analytics.'
    },
    {
      id: 3,
      title: 'Business Development Officer',
      department: 'Sales & Business Development',
      deptKey: 'sales',
      brand: 'Paidhu Group Corporate',
      location: 'Chennai / Bengaluru / Coimbatore',
      type: 'Full-time • B2B Sales & Corporate Alliances',
      experience: 'Min 2 Years Experience',
      description: 'Expand Paidhu’s commercial footprint across retail chains, modern trade, corporate gifting, and regional distributor networks. Identify strategic opportunities, pitch premium brand portfolios, negotiate commercial contracts, and hit revenue expansion milestones.'
    }
  ];

  const filteredJobs = activeFilter === 'all' 
    ? jobListings 
    : jobListings.filter(job => job.deptKey === activeFilter);

  const scrollToContent = () => {
    const el = document.getElementById('careers-content');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendToPaidhuEmail(
        `Job Application: ${selectedJob ? selectedJob.title : 'Paidhu Careers'}`,
        {
          role: selectedJob ? selectedJob.title : 'General',
          ...formData,
          resumeFileName: resumeFile ? resumeFile.name : 'Not attached',
          source: 'Careers Application Form',
        },
        resumeFile
      );
      setAppliedSuccess(true);
      setTimeout(() => {
        setAppliedSuccess(false);
        setSelectedJob(null);
        setResumeFile(null);
        setFormData({ name: '', email: '', phone: '', experience: '', linkedin: '', notes: '' });
      }, 2800);
    } catch {
      alert('Could not submit right now. Please email your application and resume to info@paidhu.com.');
    }
  };

  return (
    <div className="paidhu-cr-page">
      
      {/* =========================================================================
          SECTION 1: HERO (Artistic Watercolor Gradient matching Tata.com reference)
          ========================================================================= */}
      <section className="paidhu-cr-hero">
        <div className="paidhu-cr-hero-bg" />
        <div className="paidhu-cr-hero-scrim" />
        <div className="paidhu-cr-hero-gold-glow" />

        <div className="paidhu-cr-hero-content">
          <div className="paidhu-cr-hero-textblock">
            <span className="paidhu-cr-hero-kicker">Careers</span>
            <h1 className="paidhu-cr-hero-title">
              We Are An Equal Opportunity Employer
            </h1>

            <div className="paidhu-cr-subtitle-row">
              <div className="paidhu-cr-gold-bar" />
              <p className="paidhu-cr-hero-subtext">
                The Paidhu group is committed to providing equal opportunities in employment and creating an inclusive work environment.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Chevrons */}
        <button 
          className="paidhu-cr-scroll-chevrons"
          onClick={scrollToContent}
          aria-label="Scroll to career openings and statement"
        >
          <ChevronDown className="paidhu-cr-chevron paidhu-cr-ch-1" />
          <ChevronDown className="paidhu-cr-chevron paidhu-cr-ch-2" />
          <ChevronDown className="paidhu-cr-chevron paidhu-cr-ch-3" />
        </button>
      </section>

      {/* =========================================================================
          SECTION 2: OPEN CAREER OPPORTUNITIES
          ========================================================================= */}
      <section id="careers-content" className="paidhu-cr-openings-section">
        <div className="paidhu-cr-openings-container">
          <div className="paidhu-cr-openings-top">
            <span className="paidhu-cr-tag-label">CAREER OPPORTUNITIES</span>
            <h2 className="paidhu-cr-openings-heading">Shape the Future of Ethical Foods & Tech</h2>
            <p className="paidhu-cr-openings-subtext">
              Join our family of innovators, agronomists, and technologists dedicated to building wholesome, transparent, and regenerative food ecosystems.
            </p>

            {/* Filter Tabs */}
            <div className="paidhu-cr-filter-tabs">
              <button 
                className={`paidhu-cr-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All Openings ({jobListings.length})
              </button>
              <button 
                className={`paidhu-cr-filter-btn ${activeFilter === 'ecommerce' ? 'active' : ''}`}
                onClick={() => setActiveFilter('ecommerce')}
              >
                E-Commerce & Digital
              </button>
              <button 
                className={`paidhu-cr-filter-btn ${activeFilter === 'marketing' ? 'active' : ''}`}
                onClick={() => setActiveFilter('marketing')}
              >
                Social Media & Marketing
              </button>
              <button 
                className={`paidhu-cr-filter-btn ${activeFilter === 'sales' ? 'active' : ''}`}
                onClick={() => setActiveFilter('sales')}
              >
                Business Development
              </button>
            </div>
          </div>

          {/* Job Listings */}
          <div className="paidhu-cr-jobs-list">
            {filteredJobs.map((job) => (
              <div key={job.id} className="paidhu-cr-job-card">
                <div className="paidhu-cr-job-main">
                  <h3 className="paidhu-cr-job-title">{job.title}</h3>
                </div>

                <button 
                  className="paidhu-cr-job-btn"
                  onClick={() => setSelectedJob(job)}
                >
                  Apply Now →
                </button>
              </div>
            ))}
          </div>

          {/* General "Drop Your Resume" Card */}
          <div
            style={{
              marginTop: '2.2rem',
              padding: '2rem 2.2rem',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #0d1118 0%, #182233 100%)',
              border: '1px solid rgba(197, 168, 83, 0.4)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#d4af37',
                  marginBottom: '0.5rem',
                }}
              >
                DON&apos;T SEE YOUR ROLE?
              </span>
              <h3
                style={{
                  margin: '0 0 0.45rem',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#ffffff',
                }}
              >
                Drop Your Resume With Us
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.94rem',
                  lineHeight: 1.55,
                  color: 'rgba(255, 255, 255, 0.78)',
                }}
              >
                We are always excited to meet talented people. Upload your resume (PDF, DOC, or DOCX) and our team will review it at <strong style={{ color: '#f3e887' }}>info@paidhu.com</strong>.
              </p>
            </div>

            <button
              type="button"
              className="paidhu-cr-job-btn paidhu-cr-job-btn-light"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
              onClick={() =>
                setSelectedJob({
                  id: 'general-resume',
                  department: 'TALENT POOL',
                  title: 'General Application',
                  location: 'Paidhu Group',
                })
              }
            >
              <Upload size={17} />
              <span>Drop Your Resume →</span>
            </button>
          </div>

        </div>
      </section>



      {/* =========================================================================
          SECTION 5: CORPORATE FOOTER (Matching Newsroom Luxury Design)
          ========================================================================= */}
      <footer className="paidhu-nr-footer">
        <div className="paidhu-nr-footer-inner">
          <div className="paidhu-nr-footer-grid">
            
            {/* Col 1: Businesses */}
            <div className="paidhu-nr-footer-col">
              <h4 className="paidhu-nr-footer-heading">Businesses</h4>
              <ul className="paidhu-nr-footer-list">
                <li><a href="https://www.paidhuethicalfoods.com/" target="_blank" rel="noopener noreferrer">Paidhu Ethical Foods</a></li>
                <li><a href="https://viyara.co.in" target="_blank" rel="noopener noreferrer">Viyara</a></li>
                <li><a href="https://kalikasphere.com/" target="_blank" rel="noopener noreferrer">KalikaSphere</a></li>
              </ul>
            </div>

            {/* Col 2: Community */}
            <div className="paidhu-nr-footer-col">
              <h4 className="paidhu-nr-footer-heading">Community</h4>
              <ul className="paidhu-nr-footer-list">
                <li><a href="https://chat.whatsapp.com/H1ECUmlOhe1IVuf2X9F9lE" target="_blank" rel="noopener noreferrer">Paidhu Farms</a></li>
                <li><a href="https://chat.whatsapp.com/H1ECUmlOhe1IVuf2X9F9lE" target="_blank" rel="noopener noreferrer">Family Tales</a></li>
              </ul>
            </div>

            {/* Col 3: About */}
            <div className="paidhu-nr-footer-col">
              <h4 className="paidhu-nr-footer-heading">About Us</h4>
              <ul className="paidhu-nr-footer-list">
                <li><a href="#vision" onClick={(e) => { e.preventDefault(); if (onOpenVision) onOpenVision(); }}>The Paidhu Vision</a></li>
              </ul>
            </div>

            {/* Col 4: Newsletter & Inquiries */}
            <div className="paidhu-nr-footer-col">
              <h4 className="paidhu-nr-footer-heading">Stay Connected</h4>
              <p className="paidhu-nr-footer-subtext">
                Subscribe to receive verified Paidhu press releases, brand updates, and talent announcements.
              </p>

              <form onSubmit={handleSubscribe} className="paidhu-nr-newsletter-form">
                <input 
                  id="paidhu-footer-subscribe-careers"
                  type="email" 
                  placeholder="Enter your corporate email" 
                  className="paidhu-nr-newsletter-input"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                />
                <button type="submit" className="paidhu-nr-newsletter-btn" aria-label="Subscribe">
                  <ChevronRight size={18} />
                </button>
              </form>

              {subscribed && (
                <p className="paidhu-nr-subscribed-msg">
                  ✓ Thank you for subscribing to Paidhu Newsroom dispatches.
                </p>
              )}

              <div className="paidhu-nr-social-row">
                <a 
                  href="https://www.instagram.com/paidhu_ethicalfoods/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="paidhu-nr-social-icon" 
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
                <a 
                  href="https://www.youtube.com/results?search_query=paidhu" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="paidhu-nr-social-icon" 
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
                    <polygon points="10 15 15 12 10 9 10 15" fill="currentColor"/>
                  </svg>
                </a>
                <a 
                  href="mailto:info@paidhu.com" 
                  className="paidhu-nr-social-icon" 
                  aria-label="Email Us"
                  title="info@paidhu.com"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Footer Bottom Bar */}
          <div className="paidhu-nr-footer-bottom">
            <div className="paidhu-nr-footer-brand-wrap">
              <img 
                src="/assets/paidhu_official_logo.png" 
                alt="Paidhu" 
                className="paidhu-nr-footer-logo"
              />
              <span className="paidhu-nr-footer-copyright">
                © 2026 All rights reserved to Paidhu.
              </span>
            </div>

            <div className="paidhu-nr-footer-links">
              <a href="#privacy" onClick={onOpenContact}>Privacy Policy</a>
              <span className="paidhu-nr-footer-sep">•</span>
              <a href="#terms" onClick={onOpenContact}>Terms of Use</a>
              <span className="paidhu-nr-footer-sep">•</span>
              <a href="#contact" onClick={onOpenContact}>Equal Opportunity & POSH</a>
            </div>
          </div>
        </div>
      </footer>

      {/* =========================================================================
          APPLICATION MODAL
          ========================================================================= */}
      {selectedJob && (
        <div className="paidhu-cr-modal-backdrop" onClick={() => setSelectedJob(null)}>
          <div className="paidhu-cr-modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="paidhu-cr-modal-header">
              <div>
                <span className="paidhu-cr-badge-dept">{selectedJob.department}</span>
                <h3 className="paidhu-cr-modal-title" style={{ marginTop: '0.4rem' }}>
                  Apply for {selectedJob.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedJob(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                aria-label="Close"
              >
                <X size={22} />
              </button>
            </div>

            <div className="paidhu-cr-modal-body">
              {appliedSuccess ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <CheckCircle2 size={54} color="#16a34a" style={{ margin: '0 auto 1rem auto' }} />
                  <h4 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>
                    Application Successfully Submitted
                  </h4>
                  <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
                    Thank you for applying to Paidhu. Our People & Culture team will review your profile and reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplicationSubmit}>
                  {selectedJob.description && (
                    <div
                      style={{
                        marginBottom: '1.35rem',
                        padding: '1.1rem 1.2rem',
                        borderRadius: '8px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.5rem 1rem',
                          marginBottom: '0.7rem',
                          fontSize: '0.8rem',
                          color: '#475569',
                        }}
                      >
                        {selectedJob.experience && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600, color: '#0f172a' }}>
                            <Award size={13} /> {selectedJob.experience}
                          </span>
                        )}
                        {selectedJob.brand && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Briefcase size={13} /> {selectedJob.brand}
                          </span>
                        )}
                        {selectedJob.location && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <MapPin size={13} /> {selectedJob.location}
                          </span>
                        )}
                        {selectedJob.type && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Clock size={13} /> {selectedJob.type}
                          </span>
                        )}
                      </div>
                      <h4
                        style={{
                          margin: '0 0 0.4rem',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          color: '#0f172a',
                        }}
                      >
                        Job Description
                      </h4>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.9rem',
                          lineHeight: 1.6,
                          color: '#334155',
                        }}
                      >
                        {selectedJob.description}
                      </p>
                    </div>
                  )}

                  <div className="paidhu-cr-form-group">
                    <label className="paidhu-cr-form-label">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="paidhu-cr-form-input" 
                      placeholder="e.g. Anandhi Rajendran"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="paidhu-cr-form-grid-2">
                    <div className="paidhu-cr-form-group">
                      <label className="paidhu-cr-form-label">Email Address *</label>
                      <input 
                        type="email" 
                        required 
                        className="paidhu-cr-form-input" 
                        placeholder="you@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="paidhu-cr-form-group">
                      <label className="paidhu-cr-form-label">Phone Number *</label>
                      <input 
                        type="tel" 
                        required 
                        className="paidhu-cr-form-input" 
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="paidhu-cr-form-grid-2">
                    <div className="paidhu-cr-form-group">
                      <label className="paidhu-cr-form-label">Years of Experience</label>
                      <input 
                        type="text" 
                        className="paidhu-cr-form-input" 
                        placeholder="e.g. 4 Years"
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      />
                    </div>
                    <div className="paidhu-cr-form-group">
                      <label className="paidhu-cr-form-label">LinkedIn / Portfolio URL</label>
                      <input 
                        type="url" 
                        className="paidhu-cr-form-input" 
                        placeholder="https://linkedin.com/in/..."
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="paidhu-cr-form-group">
                    <label className="paidhu-cr-form-label" htmlFor="career-resume-upload">
                      Upload / Drop Resume (PDF, DOC, DOCX • Max 5 MB)
                    </label>
                    <label
                      htmlFor="career-resume-upload"
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDraggingResume(true);
                      }}
                      onDragLeave={() => setIsDraggingResume(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDraggingResume(false);
                        handleResumeSelect(e.dataTransfer.files?.[0]);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.9rem 1rem',
                        borderRadius: '8px',
                        border: `1.5px dashed ${isDraggingResume ? '#c5a853' : '#cbd5e1'}`,
                        backgroundColor: isDraggingResume ? 'rgba(197, 168, 83, 0.1)' : '#f8fafc',
                        cursor: 'pointer',
                        transition: 'border-color 0.2s ease, background-color 0.2s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                        {resumeFile ? (
                          <FileText size={20} color="#805d21" style={{ flexShrink: 0 }} />
                        ) : (
                          <Upload size={20} color="#64748b" style={{ flexShrink: 0 }} />
                        )}
                        <div style={{ minWidth: 0 }}>
                          <div style={{
                            fontSize: '0.88rem',
                            fontWeight: 600,
                            color: resumeFile ? '#0f172a' : '#334155',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}>
                            {resumeFile
                              ? resumeFile.name
                              : 'Click to upload or drag & drop your resume'}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                            {resumeFile
                              ? `${(resumeFile.size / 1024).toFixed(0)} KB • Attached for info@paidhu.com`
                              : 'PDF, DOC, or DOCX up to 5 MB'}
                          </div>
                        </div>
                      </div>

                      {resumeFile ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setResumeFile(null);
                          }}
                          style={{
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            borderRadius: '6px',
                            padding: '0.25rem 0.55rem',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            flexShrink: 0,
                          }}
                          aria-label="Remove resume file"
                        >
                          Remove
                        </button>
                      ) : (
                        <span style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#805d21',
                          background: 'rgba(197, 168, 83, 0.16)',
                          padding: '0.3rem 0.65rem',
                          borderRadius: '6px',
                          flexShrink: 0,
                        }}>
                          Browse
                        </span>
                      )}

                      <input
                        id="career-resume-upload"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        style={{ display: 'none' }}
                        onChange={(e) => handleResumeSelect(e.target.files?.[0])}
                      />
                    </label>
                  </div>

                  <div className="paidhu-cr-form-group">
                    <label className="paidhu-cr-form-label">Cover Note / Why Paidhu?</label>
                    <textarea 
                      rows={3}
                      className="paidhu-cr-form-textarea" 
                      placeholder="Share a brief introduction and what excites you about our ethical food & tech mission..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="paidhu-cr-form-submit">
                    Submit Application for {selectedJob.title}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

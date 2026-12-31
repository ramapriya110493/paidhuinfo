import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import './PaidhuVisionModal.css';

const BUSINESSES = [
  {
    id: 'food',
    title: 'Food: Leading a floral food revolution',
    desc: "Through PAIDHU ETHICAL FOODS Private Limited, we are bringing flowers from the garland to the plate. Every brand under the company is built on one idea: food products made with flowers. We aim to combine nature's variety with taste, quality and responsible practices, and to make floral foods a familiar part of daily life.",
    url: 'https://www.paidhuethicalfoods.com/',
    linkLabel: 'paidhuethicalfoods.com',
    linkColor: '#662654',
  },
  {
    id: 'technology',
    title: 'Technology: Software built around your business',
    desc: 'Through VIYARA, we develop customised software, with a special focus on FMCG manufacturers, civil contractors and builders. We understand that no two factories or project sites work alike, so we shape our solutions around how our clients actually operate, helping them gain clarity, control and efficiency.',
    url: 'https://viyara.co.in',
    linkLabel: 'viyara.co.in',
    linkColor: '#0c2340',
  },
  {
    id: 'education',
    title: 'Education: Skills for life',
    desc: 'Through KALIKA SPHERE, we believe children need more than marks. Our life skill programmes introduce them to practical abilities such as electrical work and plumbing, building confidence, self-reliance and respect for skilled work. We aim to prepare the next generation to adapt and thrive in a competitive world.',
    url: 'https://kalikasphere.com/',
    linkLabel: 'kalikasphere.com',
    linkColor: '#c62828',
  },
];

export const PaidhuVisionModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="pv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="paidhu-vision-title"
      onClick={onClose}
    >
      <div className="pv-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Obsidian & Gold Header Banner */}
        <div className="pv-modal-hero">
          <div className="pv-modal-hero-text">
            <h2 id="paidhu-vision-title" className="pv-title">
              ABOUT US
            </h2>
          </div>

          <button
            type="button"
            className="pv-close-btn"
            onClick={onClose}
            aria-label="Close About Paidhu Group"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="pv-modal-body">
          {/* Intro Split */}
          <div className="pv-intro-grid">
            <div className="pv-intro-copy">
              <h3 className="pv-section-heading">About Paidhu Group</h3>
              <p className="pv-lead">
                Paidhu Group is an emerging Indian enterprise working across food, technology and
                education.
              </p>
              <p>
                We look for fresh answers to everyday needs: new ways to enjoy food, smarter ways
                to run a business and practical ways to prepare children for life.
              </p>
            </div>

            <div className="pv-intro-media pv-intro-collage">
              <div className="pv-collage-tile pv-collage-wide">
                <img
                  src="/assets/paidhu_pollachi_flower_farm.jpg"
                  alt="Paidhu Ethical Foods — marigold flower farm"
                  className="pv-intro-img"
                />
              </div>
              <div className="pv-collage-tile">
                <img
                  src="/assets/viyara_tech_showcase.jpg"
                  alt="VIYARA — custom enterprise software development"
                  className="pv-intro-img"
                  style={{ objectPosition: '75% center' }}
                />
              </div>
              <div className="pv-collage-tile">
                <img
                  src="/assets/kalikasphere_kids_workshop.jpg"
                  alt="KalikaSphere — practical life skills for children"
                  className="pv-intro-img"
                  style={{ objectPosition: '62% 25%' }}
                />
              </div>
            </div>
          </div>

          {/* Our Businesses */}
          <div className="pv-why-block">
            <h3 className="pv-section-heading">Our Businesses</h3>
            <div className="pv-business-list">
              {BUSINESSES.map(({ id, title, desc, url, linkLabel, linkColor }) => (
                <div key={id} className="pv-business-card">
                  <div className="pv-business-copy">
                    <h4 className="pv-why-title">{title}</h4>
                    <p className="pv-why-desc">{desc}</p>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pv-business-link"
                      style={{ color: linkColor }}
                    >
                      <span>{linkLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="pv-vm-grid">
            <div className="pv-story-block">
              <h3 className="pv-section-heading">Our Vision</h3>
              <p>
                To be a trusted Indian group known for original ideas that enrich lives and equip
                future generations.
              </p>
            </div>

            <div className="pv-story-block">
              <h3 className="pv-section-heading">Our Mission</h3>
              <p>
                To pioneer floral foods, deliver technology that solves real business problems and
                make practical life skills part of every child’s growth.
              </p>
            </div>
          </div>

          {/* Our Values */}
          <div className="pv-values-block">
            <h3 className="pv-section-heading">Our Values</h3>
            <p className="pv-values-text">
              Integrity, innovation, quality, self-reliance and care for people and nature.
            </p>
          </div>

          {/* Closing Strip */}
          <div className="pv-cta-bar pv-cta-bar-center">
            <p className="pv-closing-line">
              Blooming Ideas, Building Futures - Paidhu Group
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

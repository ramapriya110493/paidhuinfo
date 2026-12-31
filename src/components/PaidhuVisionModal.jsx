import React, { useEffect } from 'react';
import { X, ShieldCheck, Leaf, Heart, ArrowUpRight } from 'lucide-react';
import './PaidhuVisionModal.css';

const WHY_PAIDHU = [
  {
    id: 'authenticity',
    title: 'Authenticity Guaranteed',
    desc: 'We work directly with farmers to ensure our products are 100% authentic and of the highest quality.',
    Icon: ShieldCheck,
  },
  {
    id: 'ethical-sourcing',
    title: 'Ethical Sourcing',
    desc: 'We are dedicated to ethical practices, providing you with products that are sustainably sourced and processed with care.',
    Icon: Leaf,
  },
  {
    id: 'health-wellness',
    title: 'Health & Wellness Focus',
    desc: 'Our products are designed to enhance your well-being, offering natural benefits that you can trust.',
    Icon: Heart,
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
            <span className="pv-kicker">ABOUT US • THE PAIDHU VISION</span>
            <h2 id="paidhu-vision-title" className="pv-title">
              Revolutionizing Floral-Based Foods
            </h2>
            <p className="pv-subtitle">A message from the Founder of Paidhu</p>
          </div>

          <button
            type="button"
            className="pv-close-btn"
            onClick={onClose}
            aria-label="Close The Paidhu Vision"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="pv-modal-body">
          {/* Intro Split with Authentic Saffron Harvest Photo */}
          <div className="pv-intro-grid">
            <div className="pv-intro-copy">
              <p className="pv-lead">
                As the Founder of Paidhu, I am passionate about revolutionizing the way people
                experience floral-based foods.
              </p>
              <p>
                At Paidhu, we specialize in offering high-quality, unadulterated floral foods and
                value-added products that celebrate nature’s finest offerings.
              </p>
              <p>
                Our flagship product, <strong>Kashmiri saffron</strong>, is sourced directly from
                trusted farmers in Kashmir, ensuring authenticity and purity in every strand.
              </p>
            </div>

            <div className="pv-intro-media">
              <img
                src="/assets/paidhu_saffron_harvest_field.jpg"
                alt="Direct-sourced Kashmiri saffron harvest"
                className="pv-intro-img"
              />
            </div>
          </div>

          {/* Founder Journey */}
          <div className="pv-story-block">
            <h3 className="pv-section-heading">Our Founder’s Journey</h3>
            <p>
              My journey as an entrepreneur began after an unexpected turn of events during my
              college years. Originally aspiring to a career in defense, I shifted gears following
              an accident and found my calling in the FMCG sector.
            </p>
            <p>
              After years of experience in distribution for major brands, I decided to pursue my
              passion for authentic, ethically sourced food products.
            </p>
            <p>
              At Paidhu, we are committed to educating our customers about the benefits of
              floral-based foods and the importance of consuming products that are as close to
              their natural state as possible.
            </p>
            <p>
              Our mission is to bring nature’s taste directly to your table, with products that are
              minimally processed and rich in natural flavors.
            </p>
          </div>

          {/* Why Paidhu? 3-Pillar Grid */}
          <div className="pv-why-block">
            <h3 className="pv-section-heading">Why Paidhu?</h3>
            <div className="pv-why-grid">
              {WHY_PAIDHU.map(({ id, title, desc, Icon }) => (
                <div key={id} className="pv-why-card">
                  <div className="pv-why-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h4 className="pv-why-title">{title}</h4>
                  <p className="pv-why-desc">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing CTA Strip */}
          <div className="pv-cta-bar">
            <p className="pv-closing-line">
              Let’s make healthy living a delicious reality together!
            </p>
            <a
              href="https://www.paidhuethicalfoods.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="pv-cta-btn"
            >
              <span>Visit paidhuethicalfoods.com</span>
              <ArrowUpRight size={18} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

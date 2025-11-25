import { useEffect, useRef } from 'react';
import { FaHeart, FaHandsHelping } from 'react-icons/fa';
import './HeroSection.css';

const HeroSection = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-background">
        <div className="hero-pattern"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <FaHeart /> Solidarité Intergénérationnelle
          </div>

          <h1 className="hero-title">
            Mawen : Le lien qui change le quotidien
          </h1>

          <p className="hero-subtitle">
            La première application qui met en relation des <strong>étudiants vérifiés</strong> avec des <strong>seniors</strong> pour des services à domicile en toute confiance.
          </p>

          <div className="hero-cta">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('how-it-works')}
            >
              <FaHandsHelping /> Je cherche de l'aide
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('values')}
            >
              Je veux devenir Helper
            </button>
          </div>

          <div className="hero-trust-indicators">
            <div className="trust-item">
              <span className="trust-number">500+</span>
              <span className="trust-label">Helpers vérifiés</span>
            </div>
            <div className="trust-item">
              <span className="trust-number">98%</span>
              <span className="trust-label">Satisfaction</span>
            </div>
            <div className="trust-item">
              <span className="trust-number">100%</span>
              <span className="trust-label">Identités vérifiées</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-wrapper">
            <div className="hero-image-placeholder">
              <svg className="hero-illustration" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#F6EFE7', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#E8E0D5', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>

                {/* Background */}
                <rect width="400" height="300" fill="url(#bgGradient)" />

                {/* Table */}
                <rect x="100" y="200" width="200" height="80" rx="8" fill="#D4AF37" opacity="0.3" />

                {/* Senior person (left) */}
                <circle cx="150" cy="130" r="30" fill="#E8A87C" />
                <circle cx="145" cy="125" r="3" fill="#1A5E63" />
                <circle cx="155" cy="125" r="3" fill="#1A5E63" />
                <path d="M 145 135 Q 150 138 155 135" stroke="#1A5E63" strokeWidth="2" fill="none" />
                <rect x="130" y="160" width="40" height="50" rx="5" fill="#247A80" />

                {/* Student helper (right) */}
                <circle cx="250" cy="120" r="28" fill="#C03221" opacity="0.7" />
                <circle cx="245" cy="115" r="3" fill="#1A5E63" />
                <circle cx="255" cy="115" r="3" fill="#1A5E63" />
                <path d="M 245 125 Q 250 128 255 125" stroke="#1A5E63" strokeWidth="2" fill="none" />
                <rect x="232" y="148" width="36" height="45" rx="5" fill="#D94D3D" />

                {/* Phone/tablet in middle */}
                <rect x="185" y="180" width="30" height="45" rx="4" fill="#1A5E63" />
                <rect x="188" y="183" width="24" height="36" rx="2" fill="#FFFFFF" />

                {/* Helping hands gesture */}
                <path d="M 170 165 Q 185 160 200 165" stroke="#10B981" strokeWidth="3" fill="none" strokeLinecap="round" />
                <circle cx="200" cy="165" r="4" fill="#10B981" />

                {/* Heart symbol */}
                <path d="M 200 90 L 195 85 Q 190 80 195 75 Q 200 70 205 75 Q 210 80 205 85 Z" fill="#C03221" opacity="0.8" />
              </svg>
              <p className="image-caption">Lien intergénérationnel et entraide</p>
            </div>
          </div>

          <div className="floating-card floating-card-1">
            <div className="card-icon">💙</div>
            <div className="card-text">
              <strong>Confiance</strong>
              <span>Identité vérifiée</span>
            </div>
          </div>

          <div className="floating-card floating-card-2">
            <div className="card-icon">🏘️</div>
            <div className="card-text">
              <strong>Proximité</strong>
              <span>Votre quartier</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            fill="var(--blanc-casse)"
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;

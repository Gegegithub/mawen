import { useEffect, useRef } from 'react';
import { FaIdCard, FaFileAlt, FaUserShield, FaCheckCircle } from 'react-icons/fa';
import './SecuritySection.css';

const SecuritySection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const securityFeatures = [
    {
      icon: <FaIdCard />,
      title: 'Vérification d\'identité',
      description: 'Pièce d\'identité officielle contrôlée et validée',
    },
    {
      icon: <FaFileAlt />,
      title: 'Extrait de casier judiciaire',
      description: 'Casier judiciaire vierge obligatoire pour tous les Helpers',
    },
    {
      icon: <FaUserShield />,
      title: 'Entretien personnel',
      description: 'Chaque candidat passe un entretien avec notre équipe',
    },
  ];

  return (
    <section id="security" className="security-section" ref={sectionRef}>
      <div className="container">
        <div className="security-content">
          <div className="security-text">
            <div className="security-badge">
              <FaUserShield /> Sécurité Maximale
            </div>

            <h2>Votre sécurité, notre priorité</h2>

            <p className="security-intro">
              Chez Mawen, nous comprenons que faire entrer quelqu'un chez soi demande une <strong>confiance absolue</strong>. C'est pourquoi chaque Helper suit un processus de vérification rigoureux avant d'être accepté sur la plateforme.
            </p>

            <div className="security-features">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="security-feature">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-content">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="security-guarantee">
              <FaCheckCircle className="guarantee-icon" />
              <div className="guarantee-text">
                <strong>Garantie Mawen</strong>
                <p>100% des Helpers sont vérifiés et approuvés par notre équipe dédiée</p>
              </div>
            </div>
          </div>

          <div className="security-visual">
            <div className="security-card card-1">
              <div className="card-header">
                <FaIdCard className="card-icon" />
                <span>Identité Vérifiée</span>
              </div>
              <div className="verification-badge">
                <FaCheckCircle /> Approuvé
              </div>
            </div>

            <div className="security-card card-2">
              <div className="card-header">
                <FaFileAlt className="card-icon" />
                <span>Casier Judiciaire</span>
              </div>
              <div className="verification-badge">
                <FaCheckCircle /> Vierge
              </div>
            </div>

            <div className="security-shield">
              <FaUserShield />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;

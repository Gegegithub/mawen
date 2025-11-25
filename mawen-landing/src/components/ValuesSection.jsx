import { useEffect, useRef } from 'react';
import { FaShieldAlt, FaMapMarkerAlt, FaHandHoldingHeart } from 'react-icons/fa';
import './ValuesSection.css';

const ValuesSection = () => {
  const valuesRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.value-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-on-scroll');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (valuesRef.current) {
      observer.observe(valuesRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: <FaShieldAlt />,
      title: 'Confiance Totale',
      description: 'Chaque Helper est vérifié avec une pièce d\'identité et un extrait de casier judiciaire. Votre sécurité est notre priorité absolue.',
      color: 'var(--terracotta)',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Proximité',
      description: 'Des étudiants de votre quartier, disponibles rapidement. Un service local et personnalisé, comme en famille.',
      color: 'var(--bleu-zellige)',
    },
    {
      icon: <FaHandHoldingHeart />,
      title: 'Solidarité',
      description: 'En faisant appel à un Helper, vous aidez un étudiant à financer ses études tout en créant un lien intergénérationnel.',
      color: 'var(--terracotta-light)',
    },
  ];

  return (
    <section id="values" className="values-section" ref={valuesRef}>
      <div className="container">
        <div className="section-header">
          <h2>Notre Promesse</h2>
          <p className="section-subtitle">
            Mawen réunit confiance, proximité et solidarité pour transformer les relations intergénérationnelles
          </p>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-icon" style={{ color: value.color }}>
                {value.icon}
              </div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
              <div className="value-decoration" style={{ backgroundColor: value.color }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;

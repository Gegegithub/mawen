import { useEffect, useRef } from 'react';
import { FaEdit, FaUserCheck, FaCreditCard } from 'react-icons/fa';
import './HowItWorksSection.css';

const HowItWorksSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const steps = entry.target.querySelectorAll('.step-card');
            steps.forEach((step, index) => {
              setTimeout(() => {
                step.classList.add('animate-on-scroll');
              }, index * 200);
            });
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

  const steps = [
    {
      number: '01',
      icon: <FaEdit />,
      title: 'Postez votre besoin',
      description: 'Décrivez simplement ce dont vous avez besoin : courses, aide informatique, bricolage, compagnie... Notre équipe est là pour vous guider.',
      examples: ['Courses', 'Informatique', 'Bricolage', 'Compagnie'],
    },
    {
      number: '02',
      icon: <FaUserCheck />,
      title: 'Choisissez votre Mawen',
      description: 'Consultez les profils vérifiés des Helpers de votre quartier. Chaque étudiant a été contrôlé et approuvé par notre équipe.',
      examples: ['Profils vérifiés', 'Avis clients', 'Disponibilité', 'Proximité'],
    },
    {
      number: '03',
      icon: <FaCreditCard />,
      title: 'Payez en sécurité',
      description: 'Une fois la prestation terminée à votre satisfaction, payez directement via l\'application de manière 100% sécurisée.',
      examples: ['Paiement sécurisé', 'Après service', 'Carte ou espèces', 'Reçu automatique'],
    },
  ];

  return (
    <section id="how-it-works" className="how-it-works-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Comment ça marche ?</h2>
          <p className="section-subtitle">
            Trois étapes simples pour recevoir de l'aide ou devenir Helper
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              <div className="step-examples">
                {step.examples.map((example, idx) => (
                  <span key={idx} className="example-tag">
                    {example}
                  </span>
                ))}
              </div>

              {index < steps.length - 1 && (
                <div className="step-connector">
                  <svg width="100" height="40" viewBox="0 0 100 40">
                    <path
                      d="M 0 20 Q 50 0, 100 20"
                      stroke="var(--terracotta)"
                      strokeWidth="2"
                      fill="none"
                      strokeDasharray="5,5"
                    />
                    <polygon
                      points="95,15 100,20 95,25"
                      fill="var(--terracotta)"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="cta-container">
          <button className="btn btn-primary">
            Commencer maintenant
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

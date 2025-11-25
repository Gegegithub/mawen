import { useEffect, useRef } from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.testimonial-card');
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      text: "Grâce à Youssef, je peux enfin appeler mes petits-enfants en vidéo. Il est patient et vient chaque semaine m'aider avec mon téléphone. C'est comme avoir un petit-fils à la maison.",
      author: 'Malika',
      age: 72,
      location: 'Casablanca',
      type: 'senior',
      service: 'Aide informatique',
      rating: 5,
    },
    {
      text: "Mawen me permet de payer mes études tout en me sentant utile. J'aide Mme Fatima avec ses courses et on discute beaucoup. Elle me raconte des histoires fascinantes.",
      author: 'Omar',
      age: 21,
      location: 'Rabat',
      type: 'helper',
      service: 'Courses et compagnie',
      rating: 5,
    },
    {
      text: "Après le décès de mon mari, je me sentais très seule. Grâce à Sara, j'ai retrouvé le sourire. Elle m'aide avec les tâches ménagères et nous sommes devenues amies.",
      author: 'Khadija',
      age: 68,
      location: 'Marrakech',
      type: 'senior',
      service: 'Aide à domicile',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="testimonials-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Ils nous font confiance</h2>
          <p className="section-subtitle">
            Découvrez les témoignages de notre communauté Mawen
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonial-card ${testimonial.type === 'helper' ? 'helper-card' : 'senior-card'}`}
            >
              <div className="testimonial-header">
                <FaQuoteLeft className="quote-icon" />
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="star-icon" />
                  ))}
                </div>
              </div>

              <p className="testimonial-text">{testimonial.text}</p>

              <div className="testimonial-footer">
                <div className="author-avatar">
                  {testimonial.author.charAt(0)}
                </div>
                <div className="author-info">
                  <div className="author-name">
                    {testimonial.author}, {testimonial.age} ans
                  </div>
                  <div className="author-location">{testimonial.location}</div>
                  <div className="testimonial-service">{testimonial.service}</div>
                </div>
              </div>

              <div className={`card-badge ${testimonial.type === 'helper' ? 'badge-helper' : 'badge-senior'}`}>
                {testimonial.type === 'helper' ? 'Helper Mawen' : 'Client Mawen'}
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat-item">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Note moyenne</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1200+</div>
            <div className="stat-label">Avis positifs</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">Recommandent Mawen</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

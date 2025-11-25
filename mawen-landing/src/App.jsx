import { useEffect } from 'react';
import HeroSection from './components/HeroSection';
import ValuesSection from './components/ValuesSection';
import HowItWorksSection from './components/HowItWorksSection';
import SecuritySection from './components/SecuritySection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Animation au défilement
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observer toutes les sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <HeroSection />
      <ValuesSection />
      <HowItWorksSection />
      <SecuritySection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default App;

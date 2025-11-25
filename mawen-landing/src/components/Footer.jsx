import { FaApple, FaGooglePlay, FaFacebook, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section footer-brand">
              <h3 className="footer-logo">Mawen</h3>
              <p className="footer-tagline">
                Celui qui aide - Le lien intergénérationnel qui change le quotidien
              </p>
              <div className="app-downloads">
                <a href="#" className="app-button apple">
                  <FaApple className="app-icon" />
                  <div className="app-text">
                    <span className="app-label">Télécharger sur</span>
                    <span className="app-name">App Store</span>
                  </div>
                </a>
                <a href="#" className="app-button google">
                  <FaGooglePlay className="app-icon" />
                  <div className="app-text">
                    <span className="app-label">Disponible sur</span>
                    <span className="app-name">Google Play</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Navigation</h4>
              <ul className="footer-links">
                <li><a href="#values">Nos Valeurs</a></li>
                <li><a href="#how-it-works">Comment ça marche</a></li>
                <li><a href="#security">Sécurité</a></li>
                <li><a href="#testimonials">Témoignages</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Pour vous</h4>
              <ul className="footer-links">
                <li><a href="#">Devenir Helper</a></li>
                <li><a href="#">Trouver de l'aide</a></li>
                <li><a href="#">Tarifs</a></li>
                <li><a href="#">FAQ</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-contact">
                <li>
                  <FaEnvelope className="contact-icon" />
                  <a href="mailto:contact@mawen.ma">contact@mawen.ma</a>
                </li>
                <li>
                  <FaPhone className="contact-icon" />
                  <a href="tel:+212123456789">+212 5 12 34 56 78</a>
                </li>
                <li>
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>Casablanca, Maroc</span>
                </li>
              </ul>

              <div className="social-links">
                <a href="#" className="social-link" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {new Date().getFullYear()} Mawen. Tous droits réservés.
            </p>
            <div className="footer-made-with">
              Fait avec <FaHeart className="heart-icon" /> au Maroc
            </div>
            <div className="footer-legal">
              <a href="#">Mentions légales</a>
              <span className="separator">•</span>
              <a href="#">Politique de confidentialité</a>
              <span className="separator">•</span>
              <a href="#">CGU</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

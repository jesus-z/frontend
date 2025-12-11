import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2025 Cafetería Aroma. Todos los derechos reservados.</p>
        <div className="social-icons">
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://wa.me/59171234567" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </a>
          <a href="https://www.google.com/maps/place/Cafetería+Aroma" target="_blank" rel="noreferrer" aria-label="Ubicación">
            <i className="fas fa-map-marker-alt"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

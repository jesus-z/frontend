import React from 'react';
import './ContactForm.css'; // Importa los estilos

export default function ContactForm() {
  return (
    <section className="contact-section">
      <div className="overlay"></div>

      <div className="contact-content">
        <h2>Contáctanos</h2>
        <p>¿Tienes dudas o sugerencias? ¡Estamos para ayudarte!</p>

        <form className="contact-form">
          <input type="text" placeholder="Tu nombre" required />
          <input type="email" placeholder="Tu correo" required />
          <textarea placeholder="Escribe tu mensaje..." rows="4" required></textarea>
          <button type="submit">Enviar mensaje</button>
        </form>
      </div>
    </section>
  );
}

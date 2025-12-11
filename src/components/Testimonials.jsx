import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    texto: "El mejor café que he probado, ambiente relajante.",
    nombre: "Ana Torres",
    foto: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5
  },
  {
    texto: "Excelente atención y deliciosos postres. Volveré siempre.",
    nombre: "Carlos Méndez",
    foto: "https://randomuser.me/api/portraits/men/35.jpg",
    rating: 4
  },
  {
    texto: "Un rincón perfecto para trabajar o relajarse.",
    nombre: "Lucía Fernández",
    foto: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        Testimonios
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        Lo que dicen nuestros clientes:
      </motion.p>
      <div className="testimonial-cards">
        {testimonials.map((item, index) => (
          <motion.div
            className="testimonial"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.3 }}
          >
            <img src={item.foto} alt={item.nombre} className="testimonial-foto" />
            <p className="testimonial-text">“{item.texto}”</p>
            <div className="testimonial-info">
              <strong>{item.nombre}</strong>
              <p className="testimonial-rating">{'⭐'.repeat(item.rating)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

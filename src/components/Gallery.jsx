import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Gallery.css';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  { src: '/galeria1.jpg', label: 'Interior cafetería' },
  { src: '/galeria2.jpg', label: 'Bebida elegante' },
  { src: '/galeria3.jpg', label: 'Ambiente relajado' },
  { src: '/galeria4.jpg', label: 'Latte artístico' },
  { src: '/galeria5.jpg', label: 'Vista desde la terraza' },
  { src: '/galeria6.jpg', label: 'Clientes disfrutando' },
  { src: '/galeria7.jpg', label: 'Postre artesanal' },
  { src: '/galeria8.jpg', label: 'Decoración vintage' },
  { src: '/galeria9.jpg', label: 'La mejor atencion' }
];

export default function LightboxGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <section className="section3 gallery-section">
      <motion.h2 initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        Galería
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }}>
        Un vistazo a la experiencia única de nuestra cafetería.
      </motion.p>

      <div className="gallery advanced-grid">
        {galleryImages.map((img, index) => (
          <motion.div
            key={index}
            className="gallery-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 200 }}
            data-aos="zoom-in-up"
            data-aos-delay={index * 100}
            onClick={() => setSelectedImage(img)}
          >
            <div className="card-img-wrapper">
              <img src={img.src} alt={img.label} className="gallery-image" />
              <motion.div className="caption" initial={{ y: '100%' }} whileHover={{ y: 0 }} transition={{ duration: 0.3 }}>
                {img.label}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage.src}
              alt={selectedImage.label}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ duration: 0.3 }}
            />
            <p>{selectedImage.label}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

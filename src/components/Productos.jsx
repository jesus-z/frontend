import React, { useEffect, useState } from 'react';

const Productos = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error('Error al obtener productos:', err));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Lista de Productos</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {productos.map(prod => (
          <div key={prod.Id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            width: '200px'
          }}>
            <img
              src={`http://localhost:5173${prod.ImagenPath}`}
              alt={prod.Nombre}
              style={{ width: '100%', height: '150px', objectFit: 'cover' }}
            />
            <h4>{prod.Nombre}</h4>
            <p><strong>Bs. {prod.Precio.toFixed(2)}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Productos;

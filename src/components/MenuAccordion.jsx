import React, { useState, useEffect } from 'react';
import './MenuAccordion.css';

export default function MenuAccordion({ agregarAlCarrito }) {
  const [productos, setProductos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error('Error al cargar productos:', err));
  }, []);

  const categoriasMap = {
    1: 'Café',
    2: 'Postres',
    3: 'Snacks',
    4: 'Gaseosas',
    5: 'Batidos',
    6: 'Infusiones'
  };

  const productosPorCategoria = productos.reduce((acc, prod) => {
    const nombreCategoria = categoriasMap[prod.CategoriaId] || 'Otros';
    if (!acc[nombreCategoria]) acc[nombreCategoria] = [];
    acc[nombreCategoria].push(prod);
    return acc;
  }, {});

  const toggleSection = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="menu-accordion">
      <h2 className="menu-title">Nuestro Menú</h2>
      {Object.entries(productosPorCategoria).map(([categoria, items], i) => (
        <div className="menu-section" key={i}>
          <button className="menu-toggle" onClick={() => toggleSection(i)}>
            {categoria}
            <span>{activeIndex === i ? '▲' : '▼'}</span>
          </button>
          {activeIndex === i && (
            <ul className="menu-items">
              {items.map((item, j) => (
                <li className="menu-item" key={j}>
                  <img
                    src={`http://localhost:5173${item.ImagenPath}`}
                    alt={item.Nombre}
                    className="menu-img"
                  />
                  <div>
                    <strong>{item.Nombre}</strong>
                    <p>Precio: Bs. {item.Precio.toFixed(2)}</p>
                    <button
                      className="btn-pedir"
                      onClick={() => agregarAlCarrito({
                        nombre: item.Nombre,
                        precio: item.Precio,
                        id: item.IdProducto
                      })}
                    >
                      Pedir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}

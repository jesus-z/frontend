import { useState } from 'react';
import './Carrito.css';

export default function Carrito({ carrito = [], eliminarDelCarrito, finalizarCompra, visible, setVisible }) {
  return (
    <div className="carrito-wrapper">
      <button className="carrito-toggle" onClick={() => setVisible(!visible)}>
        🛒 {carrito.length}
      </button>

      {visible && (
        <div className="carrito-menu">
          <h3>🛍️ Carrito de Compras</h3>
          {carrito.length === 0 ? (
            <p>Tu carrito está vacío.</p>
          ) : (
            <>
              <ul>
                {carrito.map((item, index) => (
                  <li key={index}>
                    {item.nombre} x {item.cantidad}
                    <button onClick={() => eliminarDelCarrito(index)}>❌</button>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  finalizarCompra();
                }}
              >
                Finalizar Compra
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

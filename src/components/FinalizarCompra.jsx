import React, { useState } from 'react';

export default function FinalizarCompra({ carrito, onVentaCompletada }) {
  const [pago, setPago] = useState('');
  const total = carrito.reduce((sum, item) => sum + item.precio, 0);
  const cambio = pago - total;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!pago || isNaN(pago) || pago < total) {
      alert('El monto pagado es insuficiente o inválido.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/ventas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ total, pago: parseFloat(pago), cambio }),
      });

      const data = await res.json();
      if (data.success) {
        alert('✅ Venta registrada con éxito');
        onVentaCompletada();
      } else {
        alert('❌ Error al registrar la venta.');
      }
    } catch (error) {
      console.error('Error al enviar venta:', error);
      alert('Error al conectar con el servidor.');
    }
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Finalizar Compra</h2>
      <p><strong>Total a pagar:</strong> Bs. {total.toFixed(2)}</p>
      <form onSubmit={handleSubmit}>
        <label>Monto Pagado:</label>
        <input
          type="number"
          value={pago}
          onChange={(e) => setPago(e.target.value)}
          placeholder="Ingresa monto"
          required
        />
        <p><strong>Cambio:</strong> Bs. {cambio > 0 ? cambio.toFixed(2) : 0}</p>
        <button type="submit">Confirmar y Registrar Venta</button>
      </form>
    </div>
  );
}

import React, { useState } from 'react';

export default function FormularioCompra({ carrito, onConfirmar }) {
  const [cliente, setCliente] = useState({
    nombre: '',
    ci: '',
    correo: '',
    direccion: '',
  });

  const [pago, setPago] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setCliente({
      ...cliente,
      [e.target.name]: e.target.value,
    });
  };

  const total = carrito.reduce((acc, prod) => acc + prod.Precio * prod.cantidad, 0);
  const cambio = pago - total;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cliente.nombre || !cliente.ci || !cliente.correo || !pago) {
      alert('Por favor, llena todos los campos obligatorios.');
      return;
    }

    if (pago < total) {
      alert(`El pago debe ser mayor o igual al total. Total: Bs. ${total.toFixed(2)}`);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/ventas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          total,
          pago: parseFloat(pago),
          cambio
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje('✅ Compra registrada exitosamente.');
        onConfirmar(cliente); // Puedes usarlo para generar factura luego
      } else {
        alert('❌ Error al registrar la venta: ' + data.mensaje);
      }
    } catch (err) {
      alert('❌ Error al conectar con el servidor.');
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', margin: '1rem' }}>
      <h2>🧾 Datos del Cliente</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="nombre" placeholder="Nombre completo" value={cliente.nombre} onChange={handleChange} required />
        <input type="text" name="ci" placeholder="Cédula de Identidad" value={cliente.ci} onChange={handleChange} required />
        <input type="email" name="correo" placeholder="Correo electrónico" value={cliente.correo} onChange={handleChange} required />
        <input type="text" name="direccion" placeholder="Dirección" value={cliente.direccion} onChange={handleChange} />

        <p>Total a pagar: <strong>Bs. {total.toFixed(2)}</strong></p>

        <input type="number" name="pago" placeholder="Monto entregado" value={pago} onChange={(e) => setPago(e.target.value)} required />

        {pago >= total && (
          <p>Cambio: <strong>Bs. {(pago - total).toFixed(2)}</strong></p>
        )}

        <button type="submit">Finalizar Compra</button>
      </form>

      {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
    </div>
  );
}

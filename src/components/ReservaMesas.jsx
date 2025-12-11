import React, { useState, useEffect } from 'react';
import './ReservaMesas.css';

const horas = Array.from({ length: 15 }, (_, i) => `${8 + i}:00`);

export default function ReservaMesas() {
  const [mesas, setMesas] = useState([]);
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [horaSeleccionada, setHoraSeleccionada] = useState(null);
  const [horasOcupadas, setHorasOcupadas] = useState([]);

  // ✅ Obtener todas las mesas
  useEffect(() => {
    fetch('http://localhost:5000/api/mesas')
      .then(res => res.json())
      .then(data => setMesas(data))
      .catch(err => console.error('Error al obtener mesas:', err));
  }, []);

  // ✅ Obtener horas reservadas para la mesa y fecha seleccionada
  useEffect(() => {
    if (fecha && mesaSeleccionada) {
      fetch(`http://localhost:5000/api/reservas?fecha=${fecha}`)
        .then(res => res.json())
        .then(data => {
          const ocupadas = data
            .filter(r => r.MesaId === mesaSeleccionada.id)
            .map(r => r.Hora);
          setHorasOcupadas(ocupadas);
        })
        .catch(err => console.error('Error al cargar reservas:', err));
    }
  }, [fecha, mesaSeleccionada]);

  const reservar = () => {
    if (!nombre || !fecha || !horaSeleccionada || !mesaSeleccionada) {
      alert('Completa todos los campos');
      return;
    }

    fetch('http://localhost:5000/api/reservar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        NombreCliente: nombre,
        Fecha: fecha,
        Hora: horaSeleccionada,
        MesaId: mesaSeleccionada.id
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('✅ Reserva exitosa');
          setNombre('');
          setFecha('');
          setHoraSeleccionada(null);
          setMesaSeleccionada(null);
        } else {
          alert(data.mensaje || '❌ Error al reservar');
        }
      })
      .catch(() => alert('❌ Error al conectar con el servidor.'));
  };

  return (
    <div className="reserva-container">
      <h2>📅 Reserva de Mesas</h2>

      <label>
        Nombre del cliente:
        <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} />
      </label>

      <label>
        Fecha:
        <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} />
      </label>

      <h3>🪑 Selecciona una mesa</h3>
      <div className="mesas-grid">
        {mesas.map(mesa => (
          <div
            key={mesa.Id}
            className={`mesa-card ${mesaSeleccionada?.id === mesa.Id ? 'seleccionada' : ''}`}
            onClick={() => setMesaSeleccionada({ id: mesa.Id, nombre: mesa.Nombre })}
          >
            <img src={`/${mesa.ImagenPath}`} alt={mesa.Nombre} />

            <p>{mesa.Nombre}</p>
          </div>
        ))}
      </div>

      {mesaSeleccionada && fecha && (
        <>
          <h3>🕓 Horarios disponibles para {mesaSeleccionada.nombre}</h3>
          <div className="horario-grid">
            {horas.map(h => (
              <button
                key={h}
                className={`hora-btn ${horasOcupadas.includes(h) ? 'ocupada' : ''} ${horaSeleccionada === h ? 'seleccionada' : ''}`}
                disabled={horasOcupadas.includes(h)}
                onClick={() => setHoraSeleccionada(h)}
              >
                {h}
              </button>
            ))}
          </div>
        </>
      )}

      <button className="btn-reservar" onClick={reservar}>Confirmar Reserva</button>
    </div>
  );
}

// src/components/MapSection.jsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { customIcon } from './leafletIcon';

export default function MapSection() {
  return (
    <section className="p-4">
      <h2 className="text-2xl font-bold mb-4">¿Cómo llegar?</h2>
      <p className="mb-4">Estamos ubicados en CAINCO Chuquisaca, Sucre:</p>

      <MapContainer
        center={[-19.0472439, -65.2609629]}
        zoom={17}
        scrollWheelZoom={false}
        style={{
          height: '400px',
          width: '100%',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 0 10px rgba(0,0,0,0.2)',
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[-19.0472439, -65.2609629]} icon={customIcon}>
          <Popup>
            <strong>CAINCO Chuquisaca</strong> 📍<br />
            España Street 64, Sucre<br />
            <a
              href="https://www.google.com/maps/place/CAINCO+Chuquisaca/@-19.0472439,-65.2609629,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              Ver en Google Maps
            </a>
          </Popup>
        </Marker>
      </MapContainer>
    </section>
  );
}

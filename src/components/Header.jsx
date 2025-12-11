import { Link } from 'react-router-dom';

export default function Header() {
  return (
<header>
  <h1 className="logo">Cafetería</h1>

      <nav>
        <Link to="/">Inicio</Link>
        <a href="/reservas">
  Mesas
</a>

        <a href="#">Pedidos</a>
        <Link to="/productos">Productos</Link>
      </nav>
      <button className="btn-signing">Ver Mas</button>
    </header>
  );
}

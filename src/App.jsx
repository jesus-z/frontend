import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import FormularioCompra from './components/FormularioCompra';
import Header from './components/Header';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Carousel from './components/Carousel';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Productos from './components/Productos';
import PageLoader from './components/PageLoader';
import MenuAccordion from './components/MenuAccordion';
import MapSection from './components/MapSection';
import Carrito from './components/Carrito';
import FinalizarCompra from './components/FinalizarCompra';
import ReservaMesas from './components/ReservaMesas';

function Home({ agregarAlCarrito }) {
  return (
    <>
      <PageLoader />
      <Header />
      <main>
        <Carousel />
        <MenuAccordion agregarAlCarrito={agregarAlCarrito} />
        <Gallery />
        <Testimonials />
        <MapSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

function App() {
  const [carrito, setCarrito] = useState([]);
  const [carritoVisible, setCarritoVisible] = useState(true);

  const agregarAlCarrito = (producto) => {
    const existente = carrito.find(item => item.nombre === producto.nombre);
    if (existente) {
      const actualizado = carrito.map(item =>
        item.nombre === producto.nombre
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );
      setCarrito(actualizado);
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (index) => {
    const nuevo = [...carrito];
    nuevo.splice(index, 1);
    setCarrito(nuevo);
  };

  return (
    <BrowserRouter>
      <Carrito
        carrito={carrito}
        eliminarDelCarrito={eliminarDelCarrito}
        finalizarCompra={() => {
          setCarritoVisible(false);
          window.location.href = '/finalizar';
        }}
        visible={carritoVisible}
        setVisible={setCarritoVisible}
      />

      <Routes>
        <Route path="/" element={<Home agregarAlCarrito={agregarAlCarrito} />} />
        <Route path="/productos" element={<><Header /><Productos /><Footer /></>} />
        <Route path="/reservas" element={<><Header /><ReservaMesas /><Footer /></>} />
        <Route path="/finalizar" element={
          <FinalizarCompra
            carrito={carrito}
            onVentaCompletada={() => {
              setCarrito([]);
              setCarritoVisible(true);
              alert('✅ Compra finalizada con éxito.');
              window.location.href = '/';
            }}
          />
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

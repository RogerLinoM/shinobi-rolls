import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Nosotros from "./pages/Nosotros";
import Carta from "./pages/Carta";
import Promociones from "./pages/Promociones";
import Contacto from "./pages/Contacto";
import CartOffcanvas from "./components/CartOffcanvas";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
    
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/nosotros" element={<Nosotros />} />

        <Route path="/carta" element={<Carta />} />

        <Route path="/promociones" element={<Promociones />} />

        <Route path="/contacto" element={<Contacto />} />

      </Routes>
      <CartOffcanvas />
    </BrowserRouter>
  );
}

export default App;
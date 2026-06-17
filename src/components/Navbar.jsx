import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-danger sticky-top shadow">
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger navbar-shinobi">  

      <div className="container">

        <Link className="navbar-brand fw-bold fs-2" to="/">
          🍣 SHINOBI ROLLS
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/nosotros">Nosotros</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/carta">Carta</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/promociones">Promociones</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contacto">Contacto</Link>
            </li>

          </ul>

          <button
            className="btn btn-warning ms-3"
            data-bs-toggle="offcanvas"
            data-bs-target="#cartCanvas"
          >
            🛒 {cart.length}
          </button>

        </div>

      </div>

    </nav>
    </nav>

  );
}

export default Navbar;
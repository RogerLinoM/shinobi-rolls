import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (

    <div className="card h-100 shadow-lg border-0">

      <img
        src={product.image}
        alt={product.name}
        className="card-img-top"
        style={{
          height: "260px",
          objectFit: "cover"
        }}
      />

      <div className="card-body d-flex flex-column">

        <h4 className="fw-bold text-danger">
          {product.name}
        </h4>

        <p className="text-muted flex-grow-1">
          {product.description}
        </p>

        <h3 className="text-warning fw-bold">
          S/ {product.price.toFixed(2)}
        </h3>

        <button
          className="btn btn-danger mt-3"
          onClick={() => addToCart(product)}
        >
          🍣 Agregar al carrito
        </button>

      </div>

    </div>

  );
}

export default ProductCard;


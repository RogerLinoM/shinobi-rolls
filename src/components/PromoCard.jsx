import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function PromoCard({ promo }) {

  const { addToCart } = useContext(CartContext);

  return (

    <div className="card promo-card shadow-lg border-0 h-100">

      <img
        src={promo.image}
        alt={promo.name}
        className="promo-img"
      />

      <div className="card-body d-flex flex-column">

        <h3 className="text-danger fw-bold">
          {promo.name}
        </h3>

        <p className="lead flex-grow-1">
          {promo.description}
        </p>

        <h2 className="text-warning fw-bold">
          S/ {promo.price.toFixed(2)}
        </h2>

        <button
          className="btn btn-danger w-100 mt-3"
          onClick={() => addToCart(promo)}
        >
          🍣 Agregar Promoción
        </button>

      </div>

    </div>

  );

}

export default PromoCard;
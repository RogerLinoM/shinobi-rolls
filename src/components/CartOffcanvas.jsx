import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartOffcanvas() {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    total
  } = useContext(CartContext);

  const finalizarPedido = () => {

    if (cart.length === 0) {
      alert("Tu carrito está vacío");
      return;
    }

    let mensaje =
      "🍣 *Pedido Shinobi Rolls*%0A%0A";

    cart.forEach(item => {

      mensaje +=
        `${item.name} x ${item.quantity} = S/ ${(item.price * item.quantity).toFixed(2)}%0A`;

    });

    mensaje += `%0A💰 *Total:* S/ ${total.toFixed(2)}`;

    window.open(
      `https://wa.me/51999888777?text=${mensaje}`,
      "_blank"
    );

  };

  return (

    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="cartCanvas"
    >

      <div className="offcanvas-header">

        <h4 className="fw-bold">
          🛒 Carrito Ninja
        </h4>

        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>

      </div>

      <div className="offcanvas-body">

        {cart.length === 0 ? (

          <div className="text-center mt-5">

            <h5>🍜</h5>

            <p>
              Tu carrito está vacío
            </p>

          </div>

        ) : (

          <>
            {cart.map(item => (

              <div
                key={item.id}
                className="border-bottom pb-3 mb-3"
              >

                <h5 className="fw-bold text-danger">

                  {item.name}

                </h5>

                <p className="mb-2">

                  Precio Unitario:
                  <strong>
                    {" "}S/ {item.price.toFixed(2)}
                  </strong>

                </p>

                <div className="d-flex align-items-center gap-2 mb-3">

                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    -
                  </button>

                  <span className="fw-bold fs-5">
                    {item.quantity}
                  </span>

                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>

                </div>

                <p className="fw-bold text-success">

                  Subtotal:
                  {" "}
                  S/ {(item.price * item.quantity).toFixed(2)}

                </p>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  🗑 Eliminar
                </button>

              </div>

            ))}

            <hr />

            <h3 className="fw-bold text-center">

              💰 Total:
              {" "}
              S/ {total.toFixed(2)}

            </h3>

            <button
              className="btn btn-success w-100 mt-3"
              onClick={finalizarPedido}
            >
              📲 Finalizar Pedido
            </button>

          </>

        )}

      </div>

    </div>

  );

}

export default CartOffcanvas;
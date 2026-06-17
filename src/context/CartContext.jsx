import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // AGREGAR PRODUCTO
  const addToCart = (product) => {

    setCart(prevCart => {

      const existing = prevCart.find(
        item => item.id === product.id
      );

      if (existing) {

        return prevCart.map(item =>

          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item

        );

      }

      return [

        ...prevCart,

        {
          ...product,
          quantity: 1
        }

      ];

    });

  };

  // AUMENTAR CANTIDAD
  const increaseQuantity = (id) => {

    setCart(prevCart =>

      prevCart.map(item =>

        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item

      )

    );

  };

  // DISMINUIR CANTIDAD
  const decreaseQuantity = (id) => {

    setCart(prevCart =>

      prevCart
        .map(item =>

          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item

        )
        .filter(item => item.quantity > 0)

    );

  };

  // ELIMINAR
  const removeFromCart = (id) => {

    setCart(prevCart =>
      prevCart.filter(item => item.id !== id)
    );

  };

  // TOTAL
  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        total
      }}
    >

      {children}

    </CartContext.Provider>

  );

};
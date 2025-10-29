import React from "react";
import { createContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item, qty) => {
    const existingItem = cartItems.find(
      (cartItem) => cartItem.name === item.name
    );

    if (existingItem) {
      const updatedCart = cartItems.map((cartItem) => {
        if (cartItem.name === item.name) {
          return { ...cartItem, quantity: cartItem.quantity + qty };
        }
        return cartItem;
      });
      setCartItems(updatedCart);
    } else {
      const newItem = { ...item, quantity: qty };
      setCartItems([...cartItems, newItem]);
    }
  };
  const removeFromCart = (itemName) => {
    setCartItems((prev) => prev.filter((item) => item.name !== itemName));
  };

  const clearCart = () => {
    setCartItems([]);
  };


  return (
    <CartContext.Provider value={{ cartItems, addToCart ,removeFromCart, clearCart}}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;

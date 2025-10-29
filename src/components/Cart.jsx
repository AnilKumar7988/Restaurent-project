import React, { useContext } from "react";
import CartContext from "./CartContext";
import { div } from "motion/react-client";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const total = cartItems.reduce((sum, it) => sum + it.price * it.quantity, 0);

  return (
   
    <div className="p-6 bg-[#fff7ed]">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-gray-600">Cart is empty.</div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((it, idx) => (
            <div key={idx} className="flex justify-between items-center bg-white p-3 rounded shadow">
              <div>
                <div className="font-semibold">{it.name}</div>
                <div className="text-sm text-gray-600">₹{it.price} × {it.quantity}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="font-semibold">₹{it.price * it.quantity}</div>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded"
                  onClick={() => removeFromCart(it.name)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center font-bold text-lg">
            <div>Total</div>
            <div>₹{total}</div>
          </div>
          {/* sefhuishfhsf */}

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
            <button className="px-4 py-2 bg-gray-300 rounded" onClick={clearCart}>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
    
  );
};

export default Cart;

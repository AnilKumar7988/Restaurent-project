// import React, { useState } from "react";
// import Navbar from "./Navbar.jsx";

// const Menu = () => {
//   const [items, setItems] = useState([
//     { name: "Burfi", price: 400, quantity: 0 },
//     { name: "Ladoo", price: 350, quantity: 0 },
//     { name: "Jalebi", price: 300, quantity: 0 },
//     { name: "Rasgulla", price: 450, quantity: 0 },
//   ]);

//   const handleDecrease = (index) => {
//     const updatedItems = [...items];
//     if (updatedItems[index].quantity > 0) {
//       updatedItems[index].quantity -= 1;
//       setItems(updatedItems);
//     }
//   };

//   const handleIncrease = (index) => {
//     const updatedItems = [...items];
//     updatedItems[index].quantity += 1;
//     setItems(updatedItems);
//   };

//   return (
//     <div className="bg-[#fff7ed]">
//       <Navbar />
//       <h1 className="text-3xl md:text-4xl font-bold text-center mt-6 text-[#7f1d1d]">
//         🍬 Menu 🍬
//       </h1>
//       <div className="overflow-x-auto px-4 py-6">
//         <table className="border w-full text-center md:text-lg lg:text-xl">
//           <thead className="bg-orange-100 text-[#7f1d1d] font-bold">
//             <tr className="border p-2">
//               <th className="border px-4 py-2">Items</th>
//               <th className="border px-4 py-2">Price</th>
//               <th className="border px-4 py-2">Quantity</th>
//               <th className="border px-4 py-2">Add to Cart</th>
//               <th className="border px-4 py-2">Buy</th>
//             </tr>
//           </thead>
//           <tbody>
//             {items.map((item, index) => (
//               <tr key={index} className="border hover:bg-orange-50 transition">
//                 <td className="px-4 py-3">{item.name}</td>
//                 <td className="px-4 py-3">{item.price}</td>
//                 <td className="px-4 py-3 flex justify-center items-center gap-2 flex-wrap">
//                   <button
//                     className="text-2xl px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
//                     onClick={() => handleDecrease(index)}
//                   >
//                     -
//                   </button>
//                   <span className="text-xl m-3 font-semibold">{item.quantity}</span>
//                   <button
//                     className="text-2xl px-3 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
//                     onClick={() => handleIncrease(index)}
//                   >
//                     +
//                   </button>
//                 </td>
//                 <td className="px-4 py-3">
//                   <button className="px-4 py-2 rounded-full bg-amber-300 hover:bg-amber-400 text-white font-semibold transition">
//                     Add to Cart
//                   </button>
//                 </td>
//                 <td className="px-4 py-3">
//                   <button className="px-4 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold transition">
//                     Buy Now
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Menu;

// ---------------------------------------------------------------------------------------------------------

import React, { useContext, useState } from "react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import CartContext from "./CartContext.jsx";

const Menu = () => {
  const [items, setItems] = useState([
    { name: "Veg Burger", price: 99, quantity: 0 },
    { name: "French Fries", price: 89, quantity: 0 },
    { name: "Cheese Pizza", price: 199, quantity: 0 },
    { name: "Veg Sandwich", price: 109, quantity: 0 },
    { name: "Spring Roll", price: 99, quantity: 0 },
    { name: "Momos(6 pcs)", price: 119, quantity: 0 },
    { name: "Chocolate Pastry", price: 79, quantity: 0 },
    { name: "Donut", price: 59, quantity: 0 },
    { name: "Cheesecake Slice", price: 149, quantity: 0 },
    { name: "Walnut Brownie", price: 99, quantity: 0 },
    { name: "Cupckae", price: 69, quantity: 0 },
    { name: "Ice Cream Scoop", price: 59, quantity: 0 },
    { name: "Samosa (2pcs)", price: 49, quantity: 0 },
    { name: "Pav Bhaji", price: 129, quantity: 0 },
    { name: "Chole Bhature", price: 139, quantity: 0 },
  ]);

const {cartItems, addToCart ,removeFromCart, clearCart} = useContext(CartContext);

  const handleDecrease = (index) => {
    const updatedItems = [...items];
    if (updatedItems[index].quantity > 0) {
      updatedItems[index].quantity -= 1;
      setItems(updatedItems);
    }
  };

  const handleIncrease = (index) => {
    const updatedItems = [...items];
    updatedItems[index].quantity += 1;
    setItems(updatedItems);
  };

const handleAddToCart = (index)=>{
  const item = items[index];
  if(item.quantity>0){
    addToCart(item, item.quantity);
  }
  

   setItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], quantity: 0 };
      return updated;
    });
}

  return (
    <div className="bg-[#fff7ed] min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold text-center p-5 text-[#7f1d1d]">
        🍬 Menu 🍬
      </h1>

      {/* Table layout for md and up */}
      <div className="hidden md:block px-4 py-6">
        <table className="w-full border text-center text-lg">
          <thead className="bg-orange-100 text-[#7f1d1d] font-bold">
            <tr>
              <th className="border px-4 py-2">Items</th>
              <th className="border px-4 py-2">Price</th>
              <th className="border px-4 py-2">Quantity</th>
              <th className="border px-4 py-2">Add to Cart</th>
              <th className="border px-4 py-2">Buy</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index} className="border hover:bg-orange-50 transition">
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">₹{item.price}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-center items-center gap-3">
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      onClick={() => handleDecrease(index)}
                    >
                      −
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
                      onClick={() => handleIncrease(index)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button className="px-4 py-2 rounded-full bg-amber-300 hover:bg-amber-400 text-white font-semibold transition" onClick={()=> handleAddToCart(index)} >
                    Add to Cart
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button className="px-4 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold transition">
                    Buy Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card layout for small screens */}
      <div className="md:hidden space-y-6 px-4 py-6">
        {items.map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-4">
            {/* Row 1: name, price, quantity */}
            <div className="flex flex-col gap-2">
              <div className="text-xl font-bold text-[#7f1d1d]">
                {item.name}
              </div>
              <div className="text-lg">Price: ₹{item.price}</div>
              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded-lg"
                  onClick={() => handleDecrease(index)}
                >
                  −
                </button>
                <span className="text-lg font-semibold">{item.quantity}</span>
                <button
                  className="px-3 py-1 bg-green-500 text-white rounded-lg"
                  onClick={() => handleIncrease(index)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Row 2: buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <button className="bg-amber-300 hover:bg-amber-400 text-white font-semibold px-4 py-2 rounded-full">
                Add to Cart
              </button>
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-full">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
};

export default Menu;

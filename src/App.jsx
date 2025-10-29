
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import Menu from "./components/Menu";
import { Route, Routes } from "react-router-dom";
import About from "./components/About";
import Cart from "./components/Cart";
import { CartProvider } from "./components/CartContext";


function App() {
 

  return (
    <>
    <CartProvider>
    <Navbar/>
    
<Routes>
  <Route path="/" element={<HomePage/>} />
   <Route path="/menu" element={<Menu/>} />
   <Route path="/about" element={<About/>}/>
   <Route path="/cart" element={<Cart/>}/>
</Routes>

  {/* <Cart/> */}
</CartProvider>

    </>
  )
}

export default App

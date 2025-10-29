import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [menuIcon, setMenuIcon] = useState(false);
  return (
    <div className="bg-[#7f1d1d] text-white shadow-md">
      <div className="navbar flex justify-between items-center px-6 ">
        <div>
          <img src="/logo.png"  alt="Logo" className="w-48 h-40 object-contain " />
        </div>
        <div className="hidden lg:flex text-2xl font-semibold gap-6 items-center text-gray-800 tracking-wide">
          <Link to="/" className="text-[#fff7ed] hover:text-orange-600 transition duration-300 ease-in-out">Home</Link>
 <Link to="/about" className="text-[#fff7ed] hover:text-orange-600 transition duration-300 ease-in-out">About</Link>
      <Link to="/menu" className="text-[#fff7ed] hover:text-orange-600 transition duration-300 ease-in-out">Menu</Link>
          <a href="" className="text-[#fff7ed] hover:text-orange-600 transition duration-300 ease-in-out">
            Gallery
          </a>
          <a href="" className="text-[#fff7ed] hover:text-orange-600 transition duration-300 ease-in-out">
            Contact Us
          </a>
           <Link to="/cart" ><i className="fa-solid fa-cart-plus text-3xl text-yellow-300"></i></Link>
        </div>
        <div className="lg:hidden">
          <GiHamburgerMenu
            className="text-3xl"
            onClick={() => setMenuIcon(!menuIcon)}
          />
        </div>
      </div>
{menuIcon &&(
  <div className="flex flex-col text-lg font-medium gap-4 px-6 py-4 bg-orange-100 rounded-b-lg shadow-inner lg:hidden">
            <Link to="/" class="text-gray-700 hover:text-orange-600 transition duration-300 ease-in-out">Home</Link>
 <Link to="/about" className="text-gray-700 hover:text-orange-600 transition duration-300 ease-in-out">About</Link>
          <Link to="/menu" class="text-gray-700 hover:text-orange-600 transition duration-300 ease-in-out">Menu</Link>
          <a href="#" className="text-gray-700 hover:text-orange-600 transition duration-300">Gallery</a>
          <a href="#" className="text-gray-700 hover:text-orange-600 transition duration-300">Contact Us</a>
           <Link to="/cart" ><i className="fa-solid fa-cart-plus text-3xl text-yellow-300"></i></Link>
        </div>

)}

    </div>
  );
};

export default Navbar;

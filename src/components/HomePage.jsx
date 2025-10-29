import React from "react";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  const goToMenu = () => {
    navigate("/menu");
  };
  return (
    <div>
      {/* hero-section bg-gradient-to-r from-orange-100 to-yellow-100 */}
      <div className="bg-[#fff7ed] flex flex-col lg:flex-row h-auto lg:h-[80vh]">
        <div className="hero-caption w-full lg:w-[45%] lg:p-10 space-y-6">
          <h1 className="text-4xl md:text-6xl font-playfair font-extrabold text-red-700">
            ENJOY YOUR HEALTHY DELICIOUS FOOD
          </h1>
          <p className="text-lg md:text-2xl text-gray-700">
            Fresh, organic ingredients crafted into mouth-watering meals. Fast
            delivery, family-friendly menu, and unbeatable taste.
          </p>
          <div className="flex flex-wrap gap-4 mb-4">
            <button
              onClick={goToMenu}
              className="order-now-btn bg-red-500 hover:bg-red-600 text-white text-lg font-semibold md:text-xl border py-3 px-6 rounded-full shadow-md transition-all duration-300"
            >
              Order Now
            </button>
            <button className="bookTable-btn bg-yellow-400 hover:bg-yellow-500 text-white text-lg font-semibold md:text-xl px-6 py-3 rounded-full shadow-md transition-all duration-300">
              <a href="#bookTable">Book a Table</a>
            </button>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 text-lg">
            <li className="text-lg md:text-2xl">✔️ Fast Delivery</li>
            <li className="text-lg md:text-2xl">✔️ Organic Ingredients</li>
            <li className="text-lg md:text-2xl">✔️ Family-Friendly Menu</li>
          </ul>
        </div>
        <div class="hero-image w-full lg:w-[55%] flex justify-center items-center mt-10 lg:mt-0 px-4">
          <img
            src="https://img.freepik.com/premium-photo/big-tasty-hamburger-plate-with-cola-fried-potatoes-isolated-white_392895-369921.jpg?w=740"
            alt="Delicious Food"
            className="w-full max-w-2xl h-[90%] object-cover rounded-xl shadow-xl"
          />
        </div>
      </div>

      {/* BOOK A TABLE */}
      <div
        className=" bg-[#fff7ed] flex flex-col lg:flex-row p-5 justify-center items-center gap-6"
        id="bookTable"
      >
        <div className="w-full lg:w-1/2">
          <img
            src="https://static3.depositphotos.com/1003631/209/i/450/depositphotos_2099183-stock-photo-fine-table-setting-in-gourmet.jpg"
            alt="table"
            className="rounded-2xl shadow-2xl w-full  object-cover"
          />
        </div>
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <input
              type="text"
              placeholder="Enter your name......"
              className="w-full  sm:w-[48%] border text-xl p-3 rounded-md"
            />
            <input
              type="email"
              placeholder="Enter your email....."
              className="w-full sm:w-[48%] border text-lg p-3 rounded-md"
            />
            <input
              type="tel"
              placeholder="Enter your contact number...."
              className="w-full sm:w-[48%] border text-lg p-3 rounded-md"
            />
            <input
              type="datetime-local"
              className="w-full sm:w-[48%] border text-lg p-3 rounded-md"
            />
            <input
              type="time"
              className="w-full sm:w-[48%] border text-lg p-3 rounded-md"
            />
            <input
              type="number"
              placeholder="No. of person"
              className="w-full sm:w-[48%] border text-lg p-3 rounded-md"
            />
            <textarea
              name=""
              id=""
              placeholder="Message"
              className="w-[98%]  border text-lg p-3 rounded-md "
            ></textarea>
          </div>
          <button className="bg-red-600 text-white text-xl font-semibold px-6 py-3 rounded-md hover:bg-red-700 transition">
            Submit
          </button>
        </div>
      </div>
      {/* LETS CONNECT WITH US */}
      <div className="bg-[#fff7ed] py-16 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-playfair font-bold text-red-600 mb-6">
          Subscribe to our mailing list for updates, news, and exclusive offers.
        </h1>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 w-full max-w-5xl mx-auto">
          <input
            type="email"
            name=""
            id=""
            placeholder="Enter your email......"
            className="border border-gray-500 text-lg md:text-xl w-full md:w-[70%] lg:w-[80%] p-4 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <input
            type="button"
            name=""
            id=""
            value="SUBSCRIBE"
            className=" bg-orange-400 hover:bg-orange-500 text-white text-lg md:text-xl font-bold w-full md:w-[30%] p-4 rounded-md shadow-md transition-all duration-300"
          />
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default HomePage;

import React from "react";
import Footer from "./Footer";

const About = () => {
  return (
    <div className="bg-[#fff7ed] ">
      {/* Quote and food video */}
      <div className="flex justify-center items-center gap-5 flex-col lg:flex-row m-5">
        <div className="w-full lg:w-1/2">
          <h1 className="text-3xl lg:text-5xl font-bold text-red-600">
            <i>
              We don’t just cook — we connect. Every plate we serve is a
              celebration of culture, creativity, and connection. Because food
              isn’t just fuel — it’s joy, comfort, and love on a plate.
            </i>
          </h1>
        </div>
        <div className="w-full lg:w-1/2">
          <video
            width="640"
            height="300"
            controls
            className="w-full rounded-2xl"
          >
            <source src="/ProjectVideo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      {/* Why to choose foodies */}

      <div className="flex flex-wrap justify-center items-stretch gap-5 m-5">
        {/* Red Card — wider and more prominent text */}
        <div className="flex-[2] min-w-[300px] max-w-[500px] p-6 rounded-2xl bg-red-500 shadow-2xl hover:bg-red-600 h-full">
          <h1 className="font-bold text-4xl text-white">Why Choose Foodies</h1>
          <p className="text-xl text-amber-50 mt-3">
            At Quick Crave, we’re more than just a fast food café — we’re your
            shortcut to flavor, comfort, and satisfaction. Whether you're
            rushing between classes, grabbing a bite with friends, or simply
            craving something delicious, we deliver bold taste without the wait.
          </p>
        </div>

        {/* Yellow Card 1 */}
        <div className="flex-1 min-w-[250px] max-w-[300px] p-6 rounded-2xl bg-yellow-400 hover:bg-yellow-500 shadow-2xl h-full">
          <h1 className="font-bold text-3xl">🍟 Flavor Rush</h1>
          <p className="text-lg mt-3">
            A burst of bold, crave-worthy flavors served fast — perfect for
            those who want taste without the wait.
          </p>
        </div>

        {/* Yellow Card 2 */}
        <div className="flex-1 min-w-[250px] max-w-[300px] p-6 rounded-2xl bg-yellow-400 hover:bg-yellow-500 shadow-2xl h-full">
          <h1 className="font-bold text-3xl">🔥 Quick Crave</h1>
          <p className="text-lg mt-3">
            Fast, satisfying bites that hit the spot. Ideal for busy foodies and
            snack lovers on the go.
          </p>
        </div>

        {/* Yellow Card 3 */}
        <div className="flex-1 min-w-[250px] max-w-[300px] p-6 rounded-2xl bg-yellow-400 hover:bg-yellow-500 shadow-2xl h-full">
          <h1 className="font-bold text-3xl">🧃 Fresh Fuel</h1>
          <p className="text-lg mt-3">
            Refreshing drinks and energizing snacks made with care — fuel up and
            feel good.
          </p>
        </div>

        {/* Yellow Card 4 */}
        <div className="flex-1 min-w-[250px] max-w-[300px] p-6 rounded-2xl bg-yellow-400 hover:bg-yellow-500 shadow-2xl h-full">
          <h1 className="font-bold text-3xl">🍔 Snack Hub</h1>
          <p className="text-lg mt-3">
            Your go-to spot for burgers, fries, wraps, and more. Freshly
            prepared bites made fast to fit your day.
          </p>
        </div>
      </div>

      {/* Chefs */}
      <div className="flex justify-center items-center">
        <h1 className="text-5xl font-bold ">OUR PROFESSIONAL CHEFS</h1>
      </div>

      <div className="flex flex-col gap-4 m-5 lg:flex-row">
        {/* Chefs card 1 */}
        <div
          id="chef1"
          className="flex flex-col flex-1 border-2 shadow-2xl p-3 rounded-2xl bg-white"
        >
          <img src="/masterChef.jpg" alt="" className="rounded-2xl w-full" />
          <div className="flex flex-col justify-center items-center">
            <p className="text-2xl font-bold">Walter White</p>
            <i className="text-xl">Master Chef</i>
            <p className="text-xl">
              Quo esse repellendus quia id. Est eum et accusantium pariatur
              fugit nihil minima suscipit corporis. Voluptate sed quas
              reiciendis animi neque sapiente.
            </p>
          </div>
        </div>
        {/* Chefs card 2 */}
        <div
          id="chef2"
          className="flex flex-col flex-1 border-2 shadow-2xl p-3 rounded-2xl bg-white"
        >
          <img src="/cook.jpg" alt="" className="rounded-2xl w-full" />
          <div className="flex flex-col justify-center items-center">
            <p className="text-2xl font-bold">Sarah Johnson</p>
            <i className="text-xl">Cook</i>
            <p className="text-xl">
              Vero omnis enim consequatur. Voluptas consectetur unde qui
              molestiae deserunt. Voluptates enim aut architecto porro
              aspernatur molestiae modi.
            </p>
          </div>
        </div>
        {/* Chefs card 3 */}
        <div
          id="chef3"
          className="flex flex-col flex-1 border-2 shadow-2xl p-3 rounded-2xl bg-white"
        >
          <img src="/pattisier.jpg" alt="" className="rounded-2xl w-full" />
          <div className="flex flex-col justify-center items-center">
            <p className="text-2xl font-bold">William Anderson</p>
            <i className="text-xl">Patissier</i>
            <p className="text-xl">
              Velit aut quia fugit et et. Dolorum ea voluptate vel tempore
              tenetur ipsa quae aut. Ipsum exercitationem iure minima enim
              corporis et voluptate.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;

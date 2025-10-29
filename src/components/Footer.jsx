import React from "react";
import { FaLocationDot } from 'react-icons/fa6';
import { FaPhoneAlt } from 'react-icons/fa';
import { BiTime } from 'react-icons/bi';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="bg-[#fff7ed] text-[#3f1d0f] pt-10 px-6">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row justify-between gap-10 mb-10">
        {/* Social */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-red-600">Follow Us At</h1>
          <div className="flex gap-4 text-3xl ">
            <FaFacebook className="hover:text-orange-500 transition" />
            <FaInstagram className="hover:text-orange-500 transition" />
            <FaLinkedin className="hover:text-orange-500 transition" />
          </div>
        </div>

        {/* Address */}
        <div className="flex gap-4 items-start">
          <FaLocationDot className="text-3xl mt-1 " />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-red-600">Address</h1>
            <p className="text-lg md:text-xl">A108 Adam Street, New York, NY 535022</p>
          </div>
        </div>

        {/* Hours */}
        <div className="flex gap-4 items-start">
          <BiTime className="text-3xl mt-1 " />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-red-600">Opening Hours</h1>
            <p className="text-lg md:text-xl">Mon–Sat: 11AM – 11PM</p>
            <p className="text-lg md:text-xl">Sunday: Closed</p>
          </div>
        </div>

        {/* Contact */}
        <div className="flex gap-4 items-start">
          <FaPhoneAlt className="text-3xl mt-1 " />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-red-600">Contact Us</h1>
            <p className="text-lg md:text-xl"><b>Phone:</b> +1 5589 55488 55</p>
            <p className="text-lg md:text-xl"><b>Email:</b> info@example.com</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-[#7f1d1d] mb-6" />

      {/* Bottom Section */}
      <div className="text-center pb-6 text-sm md:text-base">
        <p>
          &copy; Copyright 2025{" "}
          <b><i>Eat Healthy Restaurant</i></b> — All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
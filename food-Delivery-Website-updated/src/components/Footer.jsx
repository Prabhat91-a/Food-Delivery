import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => (
  <footer className="w-full bg-gradient-to-r from-green-500 to-emerald-400 text-white mt-10">
    <div className="max-w-6xl mx-auto py-10 px-6 flex flex-col md:flex-row justify-between items-start gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-3">
          Foodies<span className="text-yellow-300">Hub</span>
        </h2>
        <p className="opacity-90 max-w-xs">
          Delivering happiness to your doorstep, one delicious bite at a time.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-semibold mb-2">Quick Links</h3>
        <a href="#" className="hover:underline">
          Home
        </a>
        <a href="#" className="hover:underline">
          Menu
        </a>
        <a href="#" className="hover:underline">
          Contact
        </a>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Follow Us</h3>
        <div className="flex gap-4 text-2xl">
          <a href="#" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="#" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>

    <div className="text-center py-3 bg-black/20 text-sm">
      © {new Date().getFullYear()} FoodiesHub. All rights reserved.
    </div>
  </footer>
);

export default Footer;

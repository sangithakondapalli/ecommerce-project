import React from 'react'
import { assets } from "../assets/assets"
import { Link } from "react-router-dom";

<Link to="/collections">
  <p className="text-base font-light">SHOP NOW</p>
</Link>


function Hero() {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 py-12 px-6 sm:px-12 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-sm border border-gray-200">
      
      {/* Left Section */}
      <div className="w-full sm:w-1/2 flex flex-col items-center sm:items-start text-center sm:text-left gap-4">
        
        {/* Small Top Line */}
        <div className="flex items-center gap-3 text-gray-500">
          <span className="w-8 h-[1.5px] bg-gray-400"></span>
          <p className="tracking-widest text-sm font-light">OUR BESTSELLERS</p>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-semibold text-gray-800 leading-tight gabriela-regular">
          Latest Arrivals
        </h1>

        {/* Subtitle + line */}
        <div className="flex items-center gap-3 text-gray-500 cursor-pointer group">
          <p className="text-base font-light group-hover:text-black transition">SHOP NOW</p>
          <span className="w-8 h-[1.5px] bg-gray-400 group-hover:bg-black transition"></span>
        </div>

        {/* CTA Button */}
        <Link to="/collections">
        <button className="mt-4 bg-black text-white px-6 py-3 rounded-full text-sm shadow-md hover:bg-gray-900 transition">
          Explore Collection
        </button>
        </Link>
      </div>

      {/* Right Section */}
      <div className="w-full sm:w-1/2 flex justify-center">
        <img
          src={assets.hero_img}
          className="w-full max-w-[420px] rounded-xl shadow-md hover:scale-105 transition duration-300"
        />
      </div>
    </div>
  )
}

export default Hero

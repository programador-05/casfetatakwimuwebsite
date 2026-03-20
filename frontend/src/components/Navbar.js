import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-start space-x-12">
        {/* Orange circle with plant leaf logo */}
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-orange-500 overflow-hidden shadow-lg">
            <img
              src="/images/c logo.jpg"
              alt="Church logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-3xl font-bold text-blue-900">Casfeta Takwimu</h1>
        </div>

        <nav className="flex space-x-8 text-lg font-medium">
          <NavLink to="/" className="text-blue-900 hover:text-orange-500 transition">Home</NavLink>
          <NavLink to="/about" className="text-blue-900 hover:text-orange-500 transition">About Us</NavLink>
          <NavLink to="/services" className="text-blue-900 hover:text-orange-500 transition">Services</NavLink>
          <NavLink to="/connect" className="text-blue-900 hover:text-orange-500 transition">How We Connect</NavLink>
          <NavLink to="/contact" className="text-blue-900 hover:text-orange-500 transition">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
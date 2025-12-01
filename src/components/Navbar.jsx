import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-green-700 text-white py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold">GoGreen E-Waste</h1>
        <div className="space-x-6">
          <Link to="/" className="hover:text-green-200">Home</Link>
          <Link to="/sdgs" className="hover:text-green-200">SDG Goals</Link>
          <Link to="/why" className="hover:text-green-200">Why Recycle</Link>
          <Link to="/impacts" className="hover:text-green-200">Impacts</Link>
          <Link to="/getinvolved" className="hover:text-green-200">Get Involved</Link>
          <Link to="/calculate" className="hover:text-green-200">Calculator</Link>
          <Link to="/register" className="hover:text-green-200">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

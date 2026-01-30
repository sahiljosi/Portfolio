import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white fixed w-full z-10">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold">Sahil Portfolio</h1>
        <div className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </div>
        <ul className={`md:flex md:items-center md:static absolute bg-blue-600 w-full left-0 transition-all ${open ? "top-16" : "top-[-200px]"}`}>
          <li className="p-4 hover:text-yellow-300 cursor-pointer">Home</li>
          <li className="p-4 hover:text-yellow-300 cursor-pointer">Languages</li>
          <li className="p-4 hover:text-yellow-300 cursor-pointer">Contact</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-black text-amber-50 shadow-md fixed top-0 left-0 w-full z-50">
      <nav className="flex justify-between items-center px-6 sm:px-8 h-14">

        
        <h1 className="text-xl sm:text-2xl font-bold tracking-wide">
          RAJ
          <span className="text-amber-300 font-light ml-1">
            Selvakumar
          </span>
        </h1>

        
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          {[
            { name: "HOME", path: "/" },
            { name: "CONTACT", path: "/contact" },
            { name: "EDUCATION", path: "/education" },
            { name: "SKILLS", path: "/skill" },
            { name: "PROJECT", path: "/project" },
          ].map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `transition-colors duration-200 ${
                    isActive
                      ? "text-amber-400 border-b-2 border-amber-400"
                      : "hover:text-amber-400"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      
      {menuOpen && (
        <ul className="md:hidden bg-black border-t border-gray-800 
        flex flex-col items-center space-y-6 py-6 text-lg font-medium">

          {[
            { name: "HOME", path: "/" },
            { name: "CONTACT", path: "/contact" },
            { name: "EDUCATION", path: "/education" },
            { name: "SKILLS", path: "/skill" },
            { name: "PROJECT", path: "/project" },
          ].map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `transition-colors duration-200 ${
                    isActive
                      ? "text-amber-400 border-b-2 border-amber-400"
                      : "hover:text-amber-400"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}

        </ul>
      )}
    </header>
  );
};

export default Header;

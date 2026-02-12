import React from "react";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-amber-50 h-5 fixed bottom-0 left-0 w-full flex items-center justify-between px-8">
     
      <p className="text-sm text-amber-200 ">
        © {new Date().getFullYear()} Raj Selvakumar. All rights reserved.
      </p>

  
    </footer>
  );
};

export default Footer;

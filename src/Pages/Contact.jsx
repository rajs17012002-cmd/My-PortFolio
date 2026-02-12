import React from "react";
import { CiMail } from "react-icons/ci";
import { BsWhatsapp, BsGithub } from "react-icons/bs";
import { GrLinkedin } from "react-icons/gr";
import { FaMobileScreen } from "react-icons/fa6";

const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col pt-20">
      
     
      <div className="flex flex-col justify-center items-center px-4 sm:px-6 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl 
        font-bold text-amber-400 mb-4 tracking-widest drop-shadow-lg">
          CONTACT ME
        </h1>

        <p className="text-sm sm:text-base md:text-lg 
        text-gray-300 max-w-3xl leading-relaxed">
          Get in touch with me for collaborations, freelancing, or tech discussions!
        </p>
      </div>

      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 
      gap-6 sm:gap-8 md:gap-10 text-center 
      mt-14 sm:mt-20 px-4 sm:px-8 md:px-10 mb-16">

        
        <a
          href="mailto:rajs17012002@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="group cursor-pointer"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 
          bg-gray-900 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl
          text-gray-300 group-hover:bg-amber-400 group-hover:text-black 
          transition-all duration-500 shadow-lg">
            <CiMail />
          </div>

          <span className="text-amber-400 mt-3 block 
          text-sm sm:text-base font-semibold tracking-wide">
            MAIL
          </span>

          <p className="text-gray-400 text-xs sm:text-sm mt-1 break-all">
            rajs17012002@gmail.com
          </p>
        </a>

        
        <a
          href="https://wa.me/8637673989"
          target="_blank"
          rel="noreferrer"
          className="group cursor-pointer"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 
          bg-gray-900 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl
          text-gray-300 group-hover:bg-green-400 group-hover:text-black 
          transition-all duration-500 shadow-lg">
            <BsWhatsapp />
          </div>

          <span className="text-amber-400 mt-3 block 
          text-sm sm:text-base font-semibold tracking-wide">
            WHATSAPP
          </span>

          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            +91 8637673989
          </p>
        </a>

        
        <a
          href="https://www.linkedin.com/in/raj-s-6620971a5/"
          target="_blank"
          rel="noreferrer"
          className="group cursor-pointer"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 
          bg-gray-900 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl
          text-gray-300 group-hover:bg-blue-400 group-hover:text-black 
          transition-all duration-500 shadow-lg">
            <GrLinkedin />
          </div>

          <span className="text-amber-400 mt-3 block 
          text-sm sm:text-base font-semibold tracking-wide">
            LINKEDIN
          </span>

          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            @raj-linkedin
          </p>
        </a>

        
        <a
          href="https://github.com/rajs17012002-cmd"
          target="_blank"
          rel="noreferrer"
          className="group cursor-pointer"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 
          bg-gray-900 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl
          text-gray-300 group-hover:bg-purple-500 group-hover:text-black 
          transition-all duration-500 shadow-lg">
            <BsGithub />
          </div>

          <span className="text-amber-400 mt-3 block 
          text-sm sm:text-base font-semibold tracking-wide">
            GITHUB
          </span>

          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            @raj-github
          </p>
        </a>

        
        <a
          href="tel:+918637673989"
          className="group cursor-pointer"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 
          bg-gray-900 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl
          text-gray-300 group-hover:bg-red-400 group-hover:text-black 
          transition-all duration-500 shadow-lg">
            <FaMobileScreen />
          </div>

          <span className="text-amber-400 mt-3 block 
          text-sm sm:text-base font-semibold tracking-wide">
            CALL
          </span>

          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            +91 8637673989
          </p>
        </a>

      </div>
    </div>
  );
};

export default Contact;

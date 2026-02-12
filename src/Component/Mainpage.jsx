import React from "react";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import Raj from "../assets/Raj.jpg";
import RJ from "../assets/RJ.png";
import Contact from "../Pages/Contact";
import Education from "../Pages/Education";
import Skill from "../Pages/Skill";
import Project from "../Pages/Project";

const Mainpage = () => {
  const navigate = useNavigate();

  const goToProfile = () => {
    document.body.classList.add("page-enter");
    setTimeout(() => {
      navigate("/biodata");
      document.body.classList.remove("page-enter");
    }, 300);
  };

  return (
    <div id="home">
      
      <div
        className="bg-black text-white min-h-screen relative overflow-hidden
        flex flex-col md:flex-row items-center
        px-6 sm:px-10 md:px-16 pt-24 md:pt-0"
      >

        <div
          className="relative md:absolute  sm:md:right-16 md:right-32 
          md:top-1/2 md:-translate-y-1/2
          flex justify-center items-center animate-floating
          mb-10 md:mb-0"
        >
          
          <div className="absolute w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 
          rounded-full overflow-hidden opacity-30 blur-sm scale-110">
            <img src={RJ} alt="bg" className="w-full h-full object-cover" />
          </div>

          
          <Link to="/biodata">
            <img
              src={RJ}
              alt="Raj"
              className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-80 md:h-80
              rounded-full border-4 border-amber-400 object-cover
              shadow-[0_0_40px_rgba(251,191,36,0.9)]
              hover:scale-110 transition duration-700 z-10"
            />
          </Link>
        </div>

        
        <div className="z-10 max-w-xl text-center md:text-left">
          <h1
            className="text-3xl sm:text-4xl md:text-6xl font-extrabold 
            text-amber-400 tracking-wide leading-tight animate-slideDown"
          >
            Hi, I’m <span className="text-white">Raj</span>
          </h1>

          <p
            className="mt-4 text-base sm:text-lg md:text-xl 
            text-gray-300 font-medium tracking-wide animate-fadeInSlow"
          >
            MERN Stack Developer
          </p>

          <p
            className="mt-3 text-xl sm:text-2xl md:text-3xl 
            text-amber-200 font-semibold italic animate-glow"
          >
            Crafting modern web experiences
          </p>

          <button
            onClick={goToProfile}
            className="mt-8 inline-block text-base sm:text-lg md:text-xl font-semibold
            text-amber-400 border-2 border-amber-400 rounded-full 
            px-8 py-3 hover:bg-amber-400 hover:text-black
            transition-all duration-500 shadow-lg
            hover:shadow-[0_0_35px_#fbbf24]"
          >
            View My Profile
          </button>

         
          <div
            className="flex justify-center md:justify-start 
            space-x-8 text-2xl mt-10 animate-slideUp"
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-400 transition transform 
              hover:scale-150 hover:-translate-y-2"
            >
              <FaInstagram />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-400 transition transform 
              hover:scale-150 hover:-translate-y-2"
            >
              <FaFacebook />
            </a>

            <a
              href="https://wa.me/8637673989"
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-400 transition transform 
              hover:scale-150 hover:-translate-y-2"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        
        <div
          className="absolute left-1/2 top-1/2 
          -translate-x-1/2 -translate-y-1/2 
          hidden sm:flex animate-floatingSlow"
        >
          <div className="absolute w-64 h-64 rounded-full 
          overflow-hidden opacity-20 blur-md">
            <img src={Raj} alt="bubble" className="w-full h-full object-cover" />
          </div>

          <img
            src={Raj}
            alt="Raj bubble"
            className="relative w-40 h-40 rounded-full 
            border-2 border-amber-300 object-cover
            shadow-[0_0_25px_rgba(251,191,36,0.6)] z-10
            hover:scale-110 transition duration-700"
          />
        </div>
      </div>

      
      <section className="scroll-animate scroll-zoom">
        <Contact />
      </section>

      <section className="scroll-animate scroll-left">
        <Education />
      </section>

      <section className="scroll-animate scroll-right">
        <Skill />
      </section>

      <section className="scroll-animate scroll-rotate">
        <Project />
      </section>
    </div>
  );
};

export default Mainpage;

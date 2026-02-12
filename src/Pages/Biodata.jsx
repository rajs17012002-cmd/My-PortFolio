import React from "react";
import RajImg from "../assets/Raj.jpg";
import ApexonIMG from "../assets/apexon.jpg";
import NttIMG from "../assets/nttdata.png";

import {
  FaReact,
  FaNodeJs,
  FaLaptopCode,
  FaBriefcase,
  FaArrowLeft,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Biodata = () => {
  return (
    <div>
      <div className="min-h-screen bg-black text-white px-6 md:px-20 py-10">

        {/* BACK BUTTON */}
        <Link
          to="/"
          className="text-amber-400 flex items-center gap-2 text-lg hover:text-amber-300 transition"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        {/* PROFILE SECTION */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-10 animate-fadeIn">
          <div className="relative">
            <img
              src={RajImg}
              alt="Raj Selvakumar"
              className="w-56 h-56 rounded-full object-cover border-4 border-amber-400 shadow-[0_0_25px_#fbbf24] hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-2 right-3 bg-amber-400 text-black px-3 py-1 text-sm rounded-full font-bold">
              MERN Dev
            </div>
          </div>

          <div className="max-w-xl text-center md:text-left">
            <h1 className="text-4xl font-bold text-amber-400 mb-3">
              Raj Selvakumar
            </h1>
            <p className="text-gray-300 leading-relaxed mb-4">
              I’m a passionate{" "}
              <span className="text-amber-300 font-medium">
                MERN Stack Developer
              </span>{" "}
              who loves building modern, efficient, and beautiful web applications.
            </p>

            <p className="text-gray-400">
              When I’m not coding, I explore new UI/UX trends and listen to music 🎧 during night shifts.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full h-px bg-gray-800 my-12"></div>

        {/* EXPERIENCE TITLE */}
        <h2 className="text-3xl font-bold text-amber-400 mb-8">
          Work Experience
        </h2>

        {/* EXPERIENCE LIST */}
        <div className="max-w-6xl mx-auto space-y-12">

          {/* APEXON */}
          <div className="bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-amber-500/30 transition-all duration-500 flex flex-col md:flex-row items-center gap-6">
            <div className="w-28 h-28 flex justify-center items-center bg-white rounded-lg p-2">
              <img src={ApexonIMG} alt="Apexon" className="object-contain w-full h-full" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-amber-400 flex items-center gap-2">
                <FaBriefcase className="text-amber-300" /> Apexon
              </h2>
              <p className="text-gray-400 mt-1">
                <span className="text-amber-300 font-medium">Annotator</span> (2023 - 2024)
              </p>
              <p className="text-gray-300 mt-3 leading-relaxed">
                Worked as a Data Annotator contributing to AI datasets and model improvement.
              </p>
            </div>
          </div>

          {/* NTT DATA */}
          <div className="bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-amber-500/30 transition-all duration-500 flex flex-col md:flex-row items-center gap-6">
            <div className="w-28 h-28 flex justify-center items-center bg-white rounded-lg p-2">
              <img src={NttIMG} alt="NTT DATA" className="object-contain w-full h-full" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-amber-400 flex items-center gap-2">
                <FaBriefcase className="text-amber-300" /> NTT DATA
              </h2>
              <p className="text-gray-400 mt-1">
                <span className="text-amber-300 font-medium">Senior Insurance Operator</span> (2024 - Present)
              </p>
              <p className="text-gray-300 mt-3 leading-relaxed">
                Handling healthcare insurance processes, data accuracy, and claim operations.
              </p>
            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="w-full h-px bg-gray-800 my-12"></div>

        {/* SKILLS TITLE */}
        <h2 className="text-3xl font-bold text-amber-400 mb-10">
          Specialized Skills
        </h2>

        {/* SKILL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-gray-900 p-6 rounded-xl text-center hover:shadow-amber-500/40 transition-all duration-500 transform hover:-translate-y-2">
            <FaLaptopCode className="text-5xl text-amber-400 mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Full Stack Projects</h3>
            <p className="text-gray-400">Experience building complete MERN applications.</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl text-center hover:shadow-amber-500/40 transition-all duration-500 transform hover:-translate-y-2">
            <FaReact className="text-5xl text-amber-400 mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Frontend Excellence</h3>
            <p className="text-gray-400">Expertise in React & Tailwind CSS.</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl text-center hover:shadow-amber-500/40 transition-all duration-500 transform hover:-translate-y-2">
            <FaNodeJs className="text-5xl text-amber-400 mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Backend Mastery</h3>
            <p className="text-gray-400">Building REST APIs with Node.js & Express.</p>
          </div>
        </div>

        {/* CONNECT BUTTON */}
        <div className="mt-16 mb-10 text-center">
          <Link
            to="/contact"
            className="text-lg font-semibold border-2 border-amber-400 text-amber-400 px-6 py-3 rounded-full hover:bg-amber-400 hover:text-black transition-all duration-500"
          >
            Let’s Connect
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Biodata;

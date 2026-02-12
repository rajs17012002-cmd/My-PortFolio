import React from "react";
import Calculator from "../assets/Calculater.PNG";
import TODOAPP from "../assets/TODOAPP.PNG";
import Weather from "../assets/Wheather.PNG";
import { FaBriefcase, FaGithub } from "react-icons/fa";

const Project = () => {
  const projects = [
    {
      img: Weather,
      name: "E-commerce Site",
      tagline: "Seamless shopping experience.",
      role: "Frontend Developer",
      link: "https://e-com-8di2.vercel.app/",
      desc: "Developed a responsive e-commerce platform with intuitive UI, product filtering, and smooth checkout process.",
      featured: true, // ✅ MAIN PROJECT
    },
    {
      img: Calculator,
      name: "Calculator",
      tagline: "Clean logic. Instant results.",
      role: "Frontend Developer",
      link: "https://github.com/rajs17012002-cmd/Calculater.git",
      desc: "Designed a responsive calculator with optimized logic handling, clean UI, and smooth user interactions using modern JavaScript.",
    },
    {
      img: TODOAPP,
      name: "TODO App",
      tagline: "Organize today. Achieve tomorrow.",
      role: "MERN Stack Developer",
      link: "https://github.com/rajs17012002-cmd",
      desc: "Built a task management app with intuitive UI, CRUD functionality, and improved productivity through simple workflows.",
    },
    {
      img: Weather,
      name: "Weather App",
      tagline: "Real-time weather, beautifully delivered.",
      role: "Frontend Developer",
      link: "https://github.com/rajs17012002-cmd",
      desc: "Developed a real-time weather application using API integration, dynamic UI updates, and smooth animations.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      
      <div className="bg-linear-to-r from-gray-900 to-gray-800 
      py-16 sm:py-20 flex justify-center items-center shadow-md">
        <h1 className="text-3xl sm:text-4xl md:text-6xl 
        font-extrabold tracking-widest text-amber-400 uppercase">
          Projects
        </h1>
      </div>

      
      <div className="px-4 sm:px-8 md:px-16 py-10 sm:py-14 grid gap-8 sm:gap-10">

        {projects.map((p, i) => (
          <a
            key={i}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className={`group block rounded-2xl p-6 sm:p-8 
            shadow-lg border transition-all duration-500 cursor-pointer

            ${
              p.featured
                ? "bg-linear-to-r from-amber-500/10 to-amber-300/5 border-amber-400/40 hover:border-amber-400 hover:shadow-amber-500/30"
                : "bg-gray-900 border-gray-800 hover:border-amber-400/60 hover:shadow-amber-500/20"
            }`}
          >
            <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">

              
              <div className="w-full md:w-40 flex justify-center">
                <img
                  src={p.img}
                  alt={p.name}
                  className={`rounded-xl object-cover bg-white p-2 
                  transition-transform duration-500

                  ${
                    p.featured
                      ? "w-32 h-32 sm:w-36 sm:h-36 group-hover:scale-110"
                      : "w-24 h-24 sm:w-28 sm:h-28 group-hover:scale-105"
                  }`}
                />
              </div>

              
              <div className="flex-1 text-center md:text-left">
                <h2 className={`font-bold text-amber-400 flex items-center 
                justify-center md:justify-start gap-2

                ${
                  p.featured
                    ? "text-2xl sm:text-3xl"
                    : "text-xl sm:text-2xl"
                }`}>
                  <FaBriefcase className="text-amber-300" />
                  {p.name}

                  {p.featured && (
                    <span className="text-xs bg-amber-400 text-black px-2 py-1 rounded-full">
                      MAIN PROJECT
                    </span>
                  )}
                </h2>

                <p className="mt-1 italic text-amber-200">
                  {p.tagline}
                </p>

                <p className="text-gray-400 mt-2 text-sm sm:text-base">
                  <span className="text-amber-300 font-medium">
                    {p.role}
                  </span>
                </p>

                <p className="text-gray-300 mt-3 sm:mt-4 leading-relaxed text-sm sm:text-base">
                  {p.desc}
                </p>

                <p className="mt-4 text-amber-400 font-semibold text-sm opacity-80">
                  Click to view project →
                </p>
              </div>
            </div>
          </a>
        ))}

      </div>

      
      <div className="border-t border-gray-800 mt-10 sm:mt-16 py-12 text-center">

        <h2 className="text-xl sm:text-2xl font-semibold text-amber-400">
          More Projects
        </h2>

        <p className="text-gray-400 mt-2 text-sm sm:text-base">
          Explore additional works & experiments on my GitHub
        </p>

        <a
          href="https://github.com/rajs17012002-cmd"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 mt-6 
          bg-gray-900 border border-gray-700 px-6 py-3 rounded-full
          text-amber-400 hover:bg-amber-400 hover:text-black
          transition-all duration-400 shadow-lg"
        >
          <FaGithub />
          Visit My GitHub
        </a>
      </div>

    </div>
  );
};

export default Project;

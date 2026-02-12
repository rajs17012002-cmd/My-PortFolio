import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-20">

      
      <div className="text-center mb-16 animate-fadeDown px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl 
        font-bold text-amber-400 drop-shadow-lg tracking-widest">
          EDUCATION
        </h1>
        <p className="text-gray-400 mt-3 text-sm sm:text-base md:text-lg">
          My academic journey so far
        </p>
      </div>

      
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pb-20">

        
        <div
          className="absolute left-4 md:left-1/2 
          md:-translate-x-1/2 w-1 
          bg-linear-to-b from-amber-300 to-amber-600 
          h-full rounded-full shadow-[0_0_15px_#fbbf24]"
        />

        <div className="space-y-16 md:space-y-20">

          
          <div className="relative flex flex-col md:flex-row items-start md:items-center">
            
            
            <div className="absolute left-0 md:left-1/2 
            md:-translate-x-1/2 bg-amber-400 
            w-10 h-10 rounded-full flex items-center justify-center 
            shadow-lg">
              <FaGraduationCap className="text-black text-lg" />
            </div>

            
            <div className="ml-14 md:ml-0 md:w-1/2 md:text-right md:pr-10 animate-slideLeft">
              <h2 className="text-xl sm:text-2xl md:text-3xl 
              font-bold text-amber-300">
                2016 – 2017
              </h2>
              <h3 className="text-lg sm:text-xl font-semibold">
                SSLC
              </h3>
              <p className="text-gray-400 mt-2">
                Nanjappa Boys Higher Secondary School, Tiruppur
              </p>
            </div>

            <div className="hidden md:block md:w-1/2" />
          </div>

          
          <div className="relative flex flex-col md:flex-row items-start md:items-center">

            
            <div className="absolute left-0 md:left-1/2 
            md:-translate-x-1/2 bg-amber-400 
            w-10 h-10 rounded-full flex items-center justify-center 
            shadow-lg">
              <FaGraduationCap className="text-black text-lg" />
            </div>

            <div className="hidden md:block md:w-1/2" />

            
            <div className="ml-14 md:ml-0 md:w-1/2 md:pl-10 animate-slideRight">
              <h2 className="text-xl sm:text-2xl md:text-3xl 
              font-bold text-amber-300">
                2017 – 2019
              </h2>
              <h3 className="text-lg sm:text-xl font-semibold">
                HSLC
              </h3>
              <p className="text-gray-400 mt-2">
                Nanjappa Boys Higher Secondary School, Tiruppur
              </p>
            </div>
          </div>

       
          <div className="relative flex flex-col md:flex-row items-start md:items-center">

            
            <div className="absolute left-0 md:left-1/2 
            md:-translate-x-1/2 bg-amber-400 
            w-10 h-10 rounded-full flex items-center justify-center 
            shadow-lg">
              <FaGraduationCap className="text-black text-lg" />
            </div>

            
            <div className="ml-14 md:ml-0 md:w-1/2 md:text-right md:pr-10 animate-slideLeft">
              <h2 className="text-xl sm:text-2xl md:text-3xl 
              font-bold text-amber-300">
                2019 – 2022
              </h2>
              <h3 className="text-lg sm:text-xl font-semibold">
                COLLEGE
              </h3>
              <p className="text-gray-400 mt-2">
                A.G. Arts and Science College, Koduvoi, Tiruppur
              </p>
            </div>

            <div className="hidden md:block md:w-1/2" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Education;

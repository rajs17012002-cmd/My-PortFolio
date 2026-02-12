import React from "react";
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaGithub
} from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";

const Skill = () => {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 />, level: "95%" },
    { name: "CSS3", icon: <FaCss3Alt />, level: "90%" },
    { name: "JavaScript", icon: <FaJs />, level: "88%" },
    { name: "React.js", icon: <FaReact />, level: "85%" },
    { name: "Node.js", icon: <FaNodeJs />, level: "80%" },
    { name: "Express.js", icon: <SiExpress />, level: "78%" },
    { name: "MongoDB", icon: <SiMongodb />, level: "82%" },
    { name: "Database Mgmt", icon: <FaDatabase />, level: "80%" },
    { name: "Git & GitHub", icon: <FaGithub />, level: "85%" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="bg-gray-800 h-38 flex justify-center items-center shadow-md">
        <h1 className="text-4xl font-bold text-amber-400">SKILLS</h1>
      </div>

      <div className="max-w-6xl mx-auto py-16 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {skills.map((skill, index) => (
          <div key={index} className="bg-gray-900 p-6 rounded-xl shadow-lg transition-all duration-500 hover:scale-105">
            <div className="flex justify-center text-6xl text-amber-400 mb-4">
              {skill.icon}
            </div>

            <h2 className="text-2xl font-semibold text-center mb-3">{skill.name}</h2>

            <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-3 rounded-full" style={{ width: skill.level }}></div>
            </div>

            <p className="text-center text-gray-400 mt-2">{skill.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skill;

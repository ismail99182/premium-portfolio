import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaMobileAlt } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const skillsList = [
  { name: 'HTML5', icon: <FaHtml5 className="text-cyan-400 text-5xl mb-3" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-cyan-400 text-5xl mb-3" /> },
  { name: 'JavaScript', icon: <FaJs className="text-cyan-400 text-5xl mb-3" /> },
  { name: 'Bootstrap', icon: <FaBootstrap className="text-cyan-400 text-5xl mb-3" /> },
  { name: 'Responsive Design', icon: <FaMobileAlt className="text-cyan-400 text-5xl mb-3" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tight text-white">
          My <span className="text-cyan-400">Skills</span>
        </h2>
        <p className="text-gray-400 mt-2 text-sm">Technologies and tools I work with</p>
      </div>

      {/* Skills Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-center">
        {skillsList.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-8 bg-[#0b1329] border border-gray-800 rounded-2xl shadow-xl hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 group cursor-pointer"
          >
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {skill.icon}
            </div>
            <span className="text-gray-200 font-semibold text-base tracking-wide mt-2">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
import React from 'react';
import profileImg from '../../assets/ismail.png'; // Apni image ka path yahan check kar Lein

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-28 pb-16 flex items-center justify-center px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Side: Text Content */}
        <div className="text-left space-y-6">
          <span className="text-cyan-400 font-semibold tracking-wide uppercase text-sm bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/50">
            HI THERE, I AM
          </span>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Frontend <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Developer.</span>
          </h1>
          
          <p className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed">
            Crafting high-performance, responsive, and beautiful user interfaces with modern React and Tailwind CSS.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              className="bg-white text-gray-950 font-medium px-8 py-3.5 rounded-full hover:bg-cyan-400 transition-all duration-300 shadow-lg shadow-white/10"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border border-gray-700 text-white font-medium px-8 py-3.5 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* Right Side: Profile Image with Circular Glow */}
        <div className="flex justify-center items-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center group">
            
            {/* Glowing background effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Profile Image (Ensure image exists in assets folder) */}
            <img
              src={profileImg}
              alt="Muhammad Ismail"
              className="w-full h-full object-cover relative z-10 transform group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                // Agar image load na ho toh fallback text dikhayega
                e.target.style.display = 'none';
              }}
            />
            
            {/* Fallback Text agar image file na mile */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-semibold tracking-widest text-sm z-0">
              MUHAMMAD ISMAIL
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
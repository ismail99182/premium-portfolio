import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full max-w-[1920px] mx-auto flex items-center justify-between px-4 sm:px-6 md:px-12 lg:px-20 py-6 sticky top-0 z-50 bg-[#030712]/90 backdrop-blur-md">
      {/* Logo / Name */}
      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white shrink-0">
        Muhammad Ismail<span className="text-cyan-400">.</span>
      </h2>

      {/* Nav Links with smooth size and color transition hover animation */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-gray-400 font-medium">
        {["Home", "Education", "Skills", "Projects", "Contact"].map((item) => {
          // Home ke liye href="#" rakha hai taake top par scroll ho jaye
          const linkHref = item === "Home" ? "#" : `#${item.toLowerCase()}`;
          return (
            <a
              key={item}
              href={linkHref}
              className="transition-all duration-300 ease-in-out hover:text-cyan-400 hover:scale-110 inline-block transform"
            >
              {item}
            </a>
          );
        })}
      </div>

      {/* Connect Button */}
      <a
        href="#contact"
        className="border border-gray-700 px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm text-white hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 transition-all duration-300 shrink-0"
      >
        Let's Connect
      </a>
    </nav>
  );
}
// // import React from 'react';
// // import Navbar from './components/layout/Navbar';
// // import profileImg from './assets/ismail.png';

// // export default function App() {
// //   return (
// //     <div 
// //       style={{ backgroundColor: '#070d1b' }}
// //       className="min-h-screen text-white selection:bg-cyan-500 selection:text-black overflow-x-hidden"
// //     >
      
// //       {/* Navbar Component */}
// //       <Navbar />

// //       {/* Hero Section */}
// //       <section id="home" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 mt-8 md:mt-16 flex items-center min-h-[80vh]">
        
// //         <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          
// //           {/* Social Sidebar */}
// //           <div className="hidden md:flex flex-col gap-6 lg:gap-8 text-gray-500 pr-6 lg:pr-12 border-r border-gray-800/60">
// //             <a href="#" className="hover:text-cyan-400 transition"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
// //             <a href="#" className="hover:text-cyan-400 transition"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.49v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33s1.7.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.33 4.69-4.56 4.93.35.3.66.89.66 1.79v2.66c0 .28.17.58.67.49A10.005 10.005 0 0 0 22 12c0-5.53-4.47-10-10-10z"/></svg></a>
// //             <a href="#" className="hover:text-green-500 transition"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg></a>
// //             <a href="#" className="hover:text-cyan-400 transition"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/></svg></a>
// //           </div>

// //           {/* Hero Main Content */}
// //           <div className="flex-1 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12 w-full">
            
// //             <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
// //               <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">Hi There, I am</p>
// //               <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
// //                 Frontend <br className="hidden sm:block"/> Developer.
// //               </h1>
// //               <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed mx-auto lg:mx-0">
// //                 Crafting high-performance, responsive, and beautiful user interfaces with modern React and Tailwind CSS.
// //               </p>
// //               <div>
// //                 <a href="#projects" className="inline-block bg-white text-black px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-cyan-400 transition shadow-lg text-sm sm:text-base">
// //                   View My Work
// //                 </a>
// //               </div>
// //             </div>
            
// //             <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full border-2 border-cyan-500/30 flex items-center justify-center bg-slate-900 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)] group shrink-0">
// //               <img
// //                 src={profileImg}
// //                 alt="Muhammad Ismail"
// //                 className="w-full h-full object-cover relative z-10 group-hover:scale-105 transition-transform duration-500"
// //                 onError={(e) => { e.target.style.display = 'none'; }}
// //               />
// //               <span className="absolute text-gray-600 font-light tracking-widest text-xs sm:text-sm z-0">ISMAIL</span>
// //             </div>

// //           </div>

// //         </div>
// //       </section>

// //     </div>
// //   );
// // }
// import React from 'react';
// import Navbar from './components/layout/Navbar';
// import profileImg from './assets/ismail.png';

// export default function App() {
//   return (
//     <div 
//       style={{ backgroundColor: '#070d1b' }}
//       className="min-h-screen text-white selection:bg-cyan-500 selection:text-black overflow-x-hidden"
//     >
      
//       {/* Navbar Component */}
//       <Navbar />

//       {/* Hero Section */}
//       <section id="home" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 mt-8 md:mt-16 flex items-center min-h-[80vh]">
        
//         <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
//          {/* Social Sidebar */}
//           <div className="hidden md:flex flex-col gap-6 lg:gap-8 text-gray-500 pr-6 lg:pr-12 border-r border-gray-800/60">
//             {/* 1. LinkedIn */}
//             <a href="#" className="hover:text-cyan-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
//             {/* 2. GitHub */}
//             <a href="#" className="hover:text-cyan-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.49v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33s1.7.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.33 4.69-4.56 4.93.35.3.66.89.66 1.79v2.66c0 .28.17.58.67.49A10.005 10.005 0 0 0 22 12c0-5.53-4.47-10-10-10z"/></svg></a>
//             {/* 3. WhatsApp */}
//             <a href="#" className="hover:text-green-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.198-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg></a>
//             {/* 4. Email */}
//             <a href="#" className="hover:text-cyan-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/></svg></a>
//           </div>

//           {/* Hero Main Content */}
//           <div className="flex-1 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12 w-full">
            
//             <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
//               <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">Hi There, I am</p>
//               {/* Frontend Developer color matched with 'Hi There, I am' */}
//               <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
//                 <span className="text-cyan-400">Frontend</span> <br className="hidden sm:block"/> <span className="text-cyan-400">Developer.</span>
//               </h1>
//               <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed mx-auto lg:mx-0">
//                 Crafting high-performance, responsive, and beautiful user interfaces with modern React and Tailwind CSS.
//               </p>
//               <div>
//                 <a href="#projects" className="inline-block bg-white text-black px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-cyan-400 transition shadow-lg text-sm sm:text-base">
//                   View My Work
//                 </a>
//               </div>
//             </div>
            
//             <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full border-2 border-cyan-500/30 flex items-center justify-center bg-slate-900 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)] group shrink-0">
//               <img
//                 src={profileImg}
//                 alt="Muhammad Ismail"
//                 className="w-full h-full object-cover relative z-10 group-hover:scale-105 transition-transform duration-500"
//                 onError={(e) => { e.target.style.display = 'none'; }}
//               />
//               <span className="absolute text-gray-600 font-light tracking-widest text-xs sm:text-sm z-0">ISMAIL</span>
//             </div>

//           </div>

//         </div>
//       </section>

//     </div>
//   );
// }


import React from 'react';
import Navbar from './components/layout/Navbar';
import profileImg from './assets/ismail.png';

export default function App() {
  return (
    <div 
      style={{ backgroundColor: '#070d1b' }}
      className="min-h-screen text-white selection:bg-cyan-500 selection:text-black overflow-x-hidden"
    >
      
      {/* Navbar Component */}
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 mt-8 md:mt-16 flex items-center min-h-[80vh]">
        
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          
          {/* Social Sidebar */}
          <div className="hidden md:flex flex-col gap-6 lg:gap-8 text-gray-500 pr-6 lg:pr-12 border-r border-gray-800/60">
            {/* 1. LinkedIn */}
            <a href="#" className="hover:text-cyan-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
            {/* 2. GitHub */}
            <a href="#" className="hover:text-cyan-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.49v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33s1.7.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.33 4.69-4.56 4.93.35.3.66.89.66 1.79v2.66c0 .28.17.58.67.49A10.005 10.005 0 0 0 22 12c0-5.53-4.47-10-10-10z"/></svg></a>
            {/* 3. WhatsApp */}
            <a href="#" className="hover:text-green-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.198-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg></a>
            {/* 4. Email */}
            <a href="#" className="hover:text-cyan-400 hover:scale-125 transition-all duration-300 transform"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/></svg></a>
          </div>

          {/* Hero Main Content */}
          <div className="flex-1 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12 w-full">
            
            <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
              <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">Hi There, I am</p>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="text-cyan-400">Frontend</span> <br className="hidden sm:block"/> <span className="text-cyan-400">Developer.</span>
              </h1>
              <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed mx-auto lg:mx-0">
                Crafting high-performance, responsive, and beautiful user interfaces with modern React and Tailwind CSS.
              </p>
              <div>
                <a href="#projects" className="inline-block bg-white text-black px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-cyan-400 transition shadow-lg text-sm sm:text-base">
                  View My Work
                </a>
              </div>
            </div>
            
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full border-2 border-cyan-500/30 flex items-center justify-center bg-slate-900 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)] group shrink-0">
              <img
                src={profileImg}
                alt="Muhammad Ismail"
                className="w-full h-full object-cover relative z-10 group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span className="absolute text-gray-600 font-light tracking-widest text-xs sm:text-sm z-0">ISMAIL</span>
            </div>

          </div>

        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-24">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">My Qualification</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Education <span className="text-cyan-400">Journey</span>
          </h2>
          <div className="w-16 h-1 bg-cyan-400 mx-auto rounded-full mt-2"></div>
        </div>

        {/* Education Grid / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1 */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                {/* Graduation Cap SVG Icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  2022 - 2026
                </span>
                <h3 className="text-xl font-bold mt-2 text-white group-hover:text-cyan-400 transition-colors">
                  Bachelor in Computer Science
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Studied core software engineering principles, data structures, algorithms, and modern web application development. Building robust frontend architectures and responsive systems.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                {/* Certificate / Award SVG Icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6"/>
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
              </div>
              <div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Frontend Specialization
                </span>
                <h3 className="text-xl font-bold mt-2 text-white group-hover:text-cyan-400 transition-colors">
                  Advanced React & UI Development
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Focused heavily on professional frontend frameworks including React, Vite, Tailwind CSS v4, and modern state management tools to craft high-end user experiences.
            </p>
          </div>

        </div>

      </section>


      

{/* Skills Section */}
      <section id="skills" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-24 border-t border-gray-800/40">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">Technical Stack</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Professional <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-cyan-400 mx-auto rounded-full mt-2"></div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto pt-2">
            Core competencies in development, styling, databases, and deployment.
          </p>
        </div>

        {/* Skills Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Card 1: Frontend & Core */}
          <div className="bg-[#0b1329] border border-gray-800 p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              Frontend & Core
            </h3>
            
            <div className="space-y-6">
              {/* Skill 1 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">React.js & Vite</span>
                  <span className="text-cyan-400 font-semibold">95%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>

              {/* Skill 2 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">JavaScript (ES6+)</span>
                  <span className="text-cyan-400 font-semibold">90%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>

              {/* Skill 3 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">HTML5 & CSS3</span>
                  <span className="text-cyan-400 font-semibold">95%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Styling & UI */}
          <div className="bg-[#0b1329] border border-gray-800 p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              Styling & UI
            </h3>
            
            <div className="space-y-6">
              {/* Skill 1 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Tailwind CSS (v3 / v4)</span>
                  <span className="text-cyan-400 font-semibold">95%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>

              {/* Skill 2 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Responsive Web Design</span>
                  <span className="text-cyan-400 font-semibold">90%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>

              {/* Skill 3 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Custom Animations & Icons</span>
                  <span className="text-cyan-400 font-semibold">85%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Backend & Database */}
          <div className="bg-[#0b1329] border border-gray-800 p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              Backend & Services
            </h3>
            
            <div className="space-y-6">
              {/* Skill 1 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Supabase (Auth & DB)</span>
                  <span className="text-cyan-400 font-semibold">88%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '88%' }}></div>
                </div>
              </div>

              {/* Skill 2 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Firebase Integration</span>
                  <span className="text-cyan-400 font-semibold">85%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              {/* Skill 3 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">REST APIs & Data Handling</span>
                  <span className="text-cyan-400 font-semibold">85%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Tools & Deployment */}
          <div className="bg-[#0b1329] border border-gray-800 p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              Tools & Deployment
            </h3>
            
            <div className="space-y-6">
              {/* Skill 1 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Git & GitHub</span>
                  <span className="text-cyan-400 font-semibold">90%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>

              {/* Skill 2 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">VS Code & Cursor IDE</span>
                  <span className="text-cyan-400 font-semibold">95%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>

              {/* Skill 3 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">Vercel & PowerShell</span>
                  <span className="text-cyan-400 font-semibold">90%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-800">
                  <div className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>
      

      
    {/* Projects Section */}
      <section id="projects" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-24 border-t border-gray-800/40">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">My Work</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            My <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-cyan-400 mx-auto rounded-full mt-2"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* --- LIVE PROJECTS --- */}
          
          {/* Project 1: MaintainIQ */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Live
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                MaintainIQ
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A high-performance web application designed for tracking and managing maintenance systems efficiently with modern UI architecture.
              </p>
            </div>
            <div>
              <a 
                href="https://github.com/ismail99182/MaintainIQ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-white transition group-hover:translate-x-1"
              >
                <span>GitHub Repository</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>

          {/* Project 2: supabase-pro */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Live
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                Supabase Pro
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Integrated database management system featuring secure user authentication, session routing, and real-time dashboard operations.
              </p>
            </div>
            <div>
              <a 
                href="https://github.com/ismail99182/supabase-pro" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-white transition group-hover:translate-x-1"
              >
                <span>GitHub Repository</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>

          {/* Project 3: mini-gemini-bot */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Live
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                Mini Gemini Bot
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                An interactive AI chatbot application built with modern frontend tools to deliver smart conversational responses and user-friendly chat UI.
              </p>
            </div>
            <div>
              <a 
                href="https://github.com/ismail99182/mini-gemini-bot" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-white transition group-hover:translate-x-1"
              >
                <span>GitHub Repository</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>

          {/* --- UPCOMING PROJECTS --- */}

          {/* Upcoming 1: Ismail Care Group (Hospital/Care Icon Added) */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between opacity-80 hover:opacity-100">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                Ismail Care Group
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A community healthcare or welfare platform currently in development phase with modern UI standards.
              </p>
            </div>
            <div className="text-sm font-semibold text-gray-500">
              In Development
            </div>
          </div>

          {/* Upcoming 2: Shaheen Quran Academy */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between opacity-80 hover:opacity-100">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h6z"/></svg>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                Shaheen Quran Academy
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                An online educational web portal structured for Quran learning with clean navigation and courses layout.
              </p>
            </div>
            <div className="text-sm font-semibold text-gray-500">
              Planning Phase
            </div>
          </div>

          {/* Upcoming 3: E-commerce Website */}
          <div className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between opacity-80 hover:opacity-100">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 2-1.58L23 6.05H6.21"/></svg>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                E-commerce Website
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A full-featured online shopping web application featuring product listings, cart systems, and secure checkout UI.
              </p>
            </div>
            <div className="text-sm font-semibold text-gray-500">
              Upcoming
            </div>
          </div>

        </div>

      </section>


      {/* Contact Section */}
      <section id="contact" className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-24 border-t border-gray-800/40">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-cyan-400 text-xs sm:text-sm tracking-widest uppercase font-semibold">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Contact <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-16 h-1 bg-cyan-400 mx-auto rounded-full mt-2"></div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto pt-2">
            Have a project in mind or want to collaborate? Feel free to reach out through any of the platforms below.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          
          {/* 1. LinkedIn Card */}
          <a 
            href="https://www.linkedin.com/in/muhammad-ismail-899b7637b?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                LinkedIn
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Let's connect professionally and build our network together.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:translate-x-1 transition">
              <span>Visit Profile</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </div>
          </a>

          {/* 2. GitHub Card */}
          <a 
            href="https://github.com/ismail99182" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                GitHub
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Explore my repositories, source codes, and development projects.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:translate-x-1 transition">
              <span>Follow Repos</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </div>
          </a>

          {/* 3. WhatsApp Card */}
          <a 
            href="https://wa.me/923312283462" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                WhatsApp
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                +92 331 2283462 <br />Available for instant messaging and queries.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:translate-x-1 transition">
              <span>Chat Now</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </div>
          </a>

          {/* 4. Email Card */}
          <a 
            href="mailto:shaheensdevelopers@gmail.com" 
            className="bg-[#0b1329] border border-gray-800 hover:border-cyan-500/50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 group shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                Email
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 break-all">
                shaheensdevelopers@gmail.com <br />Send formal inquiries anytime.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:translate-x-1 transition">
              <span>Send Mail</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </div>
          </a>

        </div>

      </section>

      

    </div>
  );
}
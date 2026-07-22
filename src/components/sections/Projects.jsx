// import { projects } from "../../data/projects";

// export const Projects = () => {
//   return (
//     <section id="projects" className="py-20 container mx-auto px-6">
//       <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
//       <div className="grid md:grid-cols-3 gap-6">
//         {projects.map((p) => (
//           <div key={p.id} className="p-6 bg-[#111827] rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all">
//             <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
//             <p className="text-slate-400 mb-4 text-sm">{p.desc}</p>
//             <div className="flex gap-2">
//               {p.tech.map(t => <span key={t} className="text-[10px] bg-white/5 px-2 py-1 rounded">{t}</span>)}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };
import React from 'react';

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tight text-white">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>
        <p className="text-gray-400 mt-2 text-sm">Some of my recent work</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-[#0b1329] border border-gray-800 rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-2">Project One</h3>
          <p className="text-gray-400 text-sm">Description of the project built with React and Tailwind.</p>
        </div>
        <div className="p-6 bg-[#0b1329] border border-gray-800 rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-2">Project Two</h3>
          <p className="text-gray-400 text-sm">Description of the project built with React and Tailwind.</p>
        </div>
      </div>
    </section>
  );
}
import { useState } from 'react';
import { ICONS } from '../assets/ProjectIcons';

export default function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Smart Key Detector
  const getSafeIconKey = (p) => {
    if (p.iconKey) return p.iconKey;
    const t = (p.title || "").toLowerCase();
    if (t.includes('alphafold')) return 'alphafold';
    if (t.includes('tensorflow')) return 'tensorflow';
    if (t.includes('gemini')) return 'gemini';
    if (t.includes('kubernetes')) return 'kubernetes';
    if (t.includes('firebase')) return 'firebase';
    if (t.includes('chrome')) return 'chrome';
    return 'default';
  };

  const safeKey = getSafeIconKey(project);
  const IconComponent = ICONS[safeKey] || ICONS.default;

  // Colors
  const iconColorClass = {
    alphafold: "text-blue-500",
    tensorflow: "text-orange-500",
    gemini: "text-purple-600",
    kubernetes: "text-blue-600",
    firebase: "text-yellow-500",
    chrome: "text-green-600",
    default: "text-gray-400"
  }[safeKey];

  const bgClass = {
    alphafold: "bg-blue-50",
    tensorflow: "bg-orange-50",
    gemini: "bg-purple-50",
    kubernetes: "bg-blue-50",
    firebase: "bg-yellow-50",
    chrome: "bg-green-50",
    default: "bg-gray-50"
  }[safeKey];

  const hint = {
    alphafold: { text: "Deep Research", style: "text-blue-700 bg-blue-100 border-blue-200" },
    tensorflow: { text: "Core ML", style: "text-orange-700 bg-orange-100 border-orange-200" },
    gemini: { text: "Generative AI", style: "text-purple-700 bg-purple-100 border-purple-200" },
    kubernetes: { text: "Cloud Native", style: "text-blue-700 bg-blue-100 border-blue-200" },
    firebase: { text: "App Platform", style: "text-yellow-700 bg-yellow-100 border-yellow-200" },
    chrome: { text: "Web Engine", style: "text-green-700 bg-green-100 border-green-200" },
    default: { text: "Project", style: "text-gray-700 bg-gray-100 border-gray-200" }
  }[safeKey] || { text: "Project", style: "text-gray-700 bg-gray-100 border-gray-200" };

  return (
    <article
      className="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 hover:border-gray-300 transform hover:-translate-y-1 cursor-pointer font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => window.open(project.link, '_blank')}
    >
      {/* HEADER SECTION */}
      <div className={`h-48 overflow-hidden relative ${bgClass} flex items-center justify-center`}>
        <div className="bg-white p-6 rounded-full shadow-sm transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
          <IconComponent className={`w-16 h-16 ${iconColorClass}`} />
        </div>

        <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border ${hint.style}`}>
          {hint.text}
        </div>
      </div>

      <div className="p-8 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.2em]">
            {project.client}
          </span>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-black transition-colors tracking-tight">
          {project.title}
        </h3>

        <p className="text-gray-500 mb-8 leading-relaxed flex-1 line-clamp-3 text-[15px]">
          {project.description}
        </p>

        {/* GO LANGUAGE STYLE TAGS (Cyan/Blue Theme) */}
        {/* Normal: Light Cyan BG + Dark Text */}
        {/* Hover: Cyan/Blue Gradient BG + White Text */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags?.map((tag, i) => (
            <span 
              key={i} 
              className="px-3 py-1 text-[11px] font-bold rounded-lg border border-cyan-100
                bg-cyan-50 text-cyan-700
                hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 
                hover:text-white hover:border-transparent hover:shadow-md
                transition-all duration-300 ease-out"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* BOTTOM LINK */}
        <div className="pt-6 border-t border-gray-100 mt-auto flex justify-between items-center">
          <span className="text-sm font-bold text-gray-900 group-hover:underline decoration-2 underline-offset-4 decoration-gray-900">
            Find out more
          </span>
          <span className="text-xl text-gray-400 group-hover:text-gray-900 transform transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </article>
  );
}

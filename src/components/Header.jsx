import { useState, useEffect } from 'react';

export default function Header({ onAddClick, showForm }) {
  const [isVisible, setIsVisible] = useState(false);

  // Trigger fade-in on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    // Header container with Light Bazel Green [#F1F8E9]
    // "transition-opacity duration-1000" creates the Flutter-like fade effect
    <header 
      className={`bg-[#F1F8E9] border-b border-green-200 py-8 px-6 sm:px-12 transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo / Title Section */}
        <div className="flex items-center gap-4">
          <div className="bg-[#43a047] text-white p-3 rounded-xl shadow-lg">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
              Google <span className="text-[#43a047]">Open Source</span>
            </h1>
            <p className="text-green-800 font-medium opacity-70">
              Showcasing innovation & code
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onAddClick}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-md transition-all duration-300
            ${showForm 
              ? 'bg-red-50 text-red-600 hover:bg-red-100' 
              : 'bg-white text-[#43a047] hover:bg-[#43a047] hover:text-white border-2 border-[#43a047]'
            }
          `}
        >
          {showForm ? (
            <>✕ Close Form</>
          ) : (
            <>+ Add new Project</>
          )}
        </button>
      </div>
    </header>
  );
}

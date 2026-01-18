export default function SearchBar({ searchTerm, onSearchChange, totalProjects, filteredCount }) {
  return (
    <div className="mb-8 relative">
      <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/10 to-transparent rounded-2xl blur-xl -z-10"></div>

      <div className="relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
        <input
          type="text"
          placeholder="Search by project name, category, technology, or organization..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-14 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-300 text-slate-900 placeholder-gray-400"
        />
      </div>

      {searchTerm && (
        <div className="mt-3 flex items-center gap-2 text-sm">
          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full font-semibold">
            {filteredCount} of {totalProjects} results
          </span>
          {filteredCount === 0 && (
            <span className="text-gray-500 italic">No projects match your search</span>
          )}
        </div>
      )}

      <p className="text-sm text-gray-500 mt-2">
        💡 Try searching for: "AlphaFold", "AI", "Machine Learning", "DeepMind"
      </p>
    </div>
  );
}

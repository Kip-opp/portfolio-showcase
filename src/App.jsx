import { useState, useMemo } from 'react';
import { useProjects } from './hooks/useProjects';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProjectForm from './components/ProjectForm';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';

export default function App() {
  const { projects, addProject, deleteProject } = useProjects();
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [filterCategory, setFilterCategory] = useState('');

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Search filter
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(project => 
        project.title.toLowerCase().includes(lowerTerm) ||
        project.description.toLowerCase().includes(lowerTerm) ||
        project.client.toLowerCase().includes(lowerTerm) ||
        project.category.toLowerCase().includes(lowerTerm) ||
        (project.tags && project.tags.some(tag => tag.toLowerCase().includes(lowerTerm)))
      );
    }

    // Category filter
    if (filterCategory) {
      result = result.filter(p => p.category === filterCategory);
    }

    // Sorting
    switch (sortBy) {
      case 'featured': result.sort((a, b) => (b.featured ? 1 : -1)); break;
      case 'newest': result.sort((a, b) => parseInt(b.date) - parseInt(a.date)); break;
      case 'oldest': result.sort((a, b) => parseInt(a.date) - parseInt(b.date)); break;
      case 'alphabetical': result.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }
    return result;
  }, [projects, searchTerm, filterCategory, sortBy]);

  const categories = [...new Set(projects.map(p => p.category))];

  return (
    // BAZEL GREEN BACKGROUND [#43a047]
    <div className="flex flex-col min-h-screen bg-[#43a047] font-sans selection:bg-green-200">
      
      {/* Header */}
      <Header onAddClick={() => setShowForm(!showForm)} showForm={showForm} />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 py-16">
        
        {/* Search and Filter Section */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl mb-12">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            totalProjects={projects.length}
            filteredCount={filteredProjects.length}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#43a047] text-gray-700"
              >
                <option value="">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#43a047] text-gray-700"
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="alphabetical">A-Z</option>
              </select>
            </div>

            <div className="flex items-end justify-end">
              <div className="bg-green-50 px-6 py-3 rounded-xl border border-green-100">
                <span className="text-xs font-bold text-green-800 uppercase tracking-wide mr-2">Projects</span>
                <span className="text-2xl font-bold text-[#43a047]">{filteredProjects.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="mb-12 animate-slideDown">
            <ProjectForm
              onAddProject={(data) => {
                addProject(data);
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Results Title */}
        <div className="mb-10 text-white">
          <h2 className="text-4xl font-bold mb-2 tracking-tight">
            {searchTerm || filterCategory ? 'Search Results' : 'Open Source Portfolio'}
          </h2>
          <p className="text-green-100 text-lg opacity-90">
            {searchTerm ? `Found ${filteredProjects.length} matches for "${searchTerm}"` : 'Exploring innovation in code'}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={deleteProject}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-white/10 rounded-3xl border-2 border-white/20 backdrop-blur">
            <div className="text-6xl mb-4">🔭</div>
            <h3 className="text-2xl font-bold text-white mb-2">No projects found</h3>
            <button 
              onClick={() => { setSearchTerm(''); setFilterCategory(''); }}
              className="text-white underline hover:text-green-100"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

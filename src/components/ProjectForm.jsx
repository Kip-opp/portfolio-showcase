import { useState } from 'react';

export default function ProjectForm({ onAddProject, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    client: '',
    category: 'AI Research',
    image: '', // Image URL field restored
    tags: '',
    link: '',
    featured: false,
    date: new Date().getFullYear().toString()
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddProject({
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
      id: Date.now(),
      // Use a default icon-like color or allow passing it if you extend this further
      color: "bg-gray-50", 
      iconColor: "text-gray-500"
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-green-100">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Add New Project</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-2">Project Title</label>
          <input
            required
            type="text"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1DB954] outline-none transition-all"
            value={formData.title}
            onChange={e => setFormData({...formData, title: e.target.value})}
            placeholder="e.g. Project Starline"
          />
        </div>

       

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
          <select
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1DB954] outline-none transition-all"
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value})}
          >
            <option>AI Research</option>
            <option>Framework</option>
            <option>Infrastructure</option>
            <option>Platform</option>
            <option>Browser</option>
          </select>
        </div>

        <div className="md:col-span-2">
           <label className="block text-sm font-bold text-gray-700 mb-2">Image URL (Optional)</label>
           <input
            type="url"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1DB954] outline-none transition-all"
            value={formData.image}
            onChange={e => setFormData({...formData, image: e.target.value})}
            placeholder="https://..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
          <textarea
            required
            rows="3"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1DB954] outline-none transition-all"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-8 py-3 font-bold text-white bg-[#1DB954] hover:bg-[#1ed760] rounded-xl shadow-lg transition-all transform hover:scale-105"
        >
          Add Project
        </button>
      </div>
    </form>
  );
}

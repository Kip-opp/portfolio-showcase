import { useState, useEffect } from 'react';
import { GOOGLE_PROJECTS } from '../GOOGLE_PROJECTS_DATA';

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load projects from localStorage on mount
  useEffect(() => {
    const loadProjects = () => {
      try {
        const saved = localStorage.getItem('googleProjects');
        if (saved) {
          setProjects(JSON.parse(saved));
        } else {
          setProjects(GOOGLE_PROJECTS);
          localStorage.setItem('googleProjects', JSON.stringify(GOOGLE_PROJECTS));
        }
      } catch (error) {
        console.error('Error loading projects:', error);
        setProjects(GOOGLE_PROJECTS);
      }
      setIsLoading(false);
    };

    loadProjects();
  }, []);

  // Save to localStorage whenever projects change
  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem('googleProjects', JSON.stringify(projects));
    }
  }, [projects]);

  const addProject = (projectData) => {
    const newProject = {
      ...projectData,
      id: Math.max(...projects.map(p => p.id), 0) + 1,
      featured: projectData.featured || false,
      date: projectData.date || new Date().getFullYear().toString(),
      color: projectData.color || 'from-blue-500 to-cyan-400',
      link: projectData.link || '#'
    };
    setProjects([newProject, ...projects]);
    return newProject;
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const updateProject = (id, updatedData) => {
    setProjects(projects.map(p => 
      p.id === id ? { ...p, ...updatedData } : p
    ));
  };

  const searchProjects = (term) => {
    const lowerTerm = term.toLowerCase();
    return projects.filter(project => {
      return (
        project.title.toLowerCase().includes(lowerTerm) ||
        project.description.toLowerCase().includes(lowerTerm) ||
        project.client.toLowerCase().includes(lowerTerm) ||
        project.category.toLowerCase().includes(lowerTerm) ||
        project.tags.some(tag => tag.toLowerCase().includes(lowerTerm))
      );
    });
  };

  const filterByCategory = (category) => {
    return projects.filter(p => p.category === category);
  };

  const getCategories = () => {
    return [...new Set(projects.map(p => p.category))];
  };

  const sortProjects = (sortBy) => {
    const sorted = [...projects];
    switch (sortBy) {
      case 'featured':
        return sorted.sort((a, b) => (b.featured ? 1 : -1));
      case 'newest':
        return sorted.sort((a, b) => parseInt(b.date) - parseInt(a.date));
      case 'oldest':
        return sorted.sort((a, b) => parseInt(a.date) - parseInt(b.date));
      case 'alphabetical':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sorted;
    }
  };

  return {
    projects,
    isLoading,
    addProject,
    deleteProject,
    updateProject,
    searchProjects,
    filterByCategory,
    getCategories,
    sortProjects
  };
}

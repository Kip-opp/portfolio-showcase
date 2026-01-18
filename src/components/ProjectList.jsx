import ProjectCard from './ProjectCard';

export default function ProjectsList({ projects, onDeleteProject }) {
  return (
    <section>
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={onDeleteProject}
            />
          ))}
        </div>
      ) : (
        <div className="col-span-full bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300 p-12 text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">No Projects Found</h3>
          <p className="text-slate-600 text-lg">
            Start by adding a new project or adjusting your search filters
          </p>
        </div>
      )}
    </section>
  );
}

import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
  return (
    <div>
      <h2>Projects</h2>

      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </div>
  );
}

export default ProjectList;
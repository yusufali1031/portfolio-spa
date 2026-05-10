function ProjectCard({ project }) {
  return (
    <div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <hr />
    </div>
  );
}

export default ProjectCard;
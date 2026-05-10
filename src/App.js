import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";

function App() {
  const [search, setSearch] = useState("");
  const [projects, setProjects] = useState([]);

  function addProject(newProject) {
    setProjects([...projects, newProject]);
  }

  
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>My Projects</h1>

      <SearchBar setSearchTerm={setSearch} />

      <AddProjectForm addProject={addProject} />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;
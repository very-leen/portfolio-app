import React, { useState } from 'react';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';
import './App.css';

const initialProjects = [
  { id: 1, title: 'Todo App', description: 'A simple todo app built with React' },
  { id: 2, title: 'Weather App', description: 'A simple weather app built with React' }
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState('');

  // Function to add a new project
  const handleAddProject = (newProject) => {
    setProjects([newProject, ...projects]);
  };

  // Filter projects based on search term
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <ProjectForm onAddProject={handleAddProject} />
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
}

export default App;
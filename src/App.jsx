// src/App.jsx
import React from 'react';
import ProjectCard from './components/ProjectCard'; // Uvozimo komponentu
import { projects } from './data/projectsData';     // Uvozimo podatke
import './App.css'; // Ovde ćemo dodati malo stila

function App() {
  return (
    <div className="app-container">
      <h1>Moji Projekti</h1>
      <p>Dobrodošli u moj portfolio.</p>
      
      <div className="projects-grid">
        {/* OVO JE KLJUČNI DEO: WORKFLOW PODATAKA */}
        {projects.map((singleProject) => (
          <ProjectCard key={singleProject.id} project={singleProject} />
        ))}
      </div>
    </div>
  );
}

export default App;

// src/components/ProjectCard.jsx
import React from 'react';

// Ova funkcija prima "props" (podatke)
const ProjectCard = ({ project }) => {
  return (
    <div className="card">
      <img src={project.image} alt={project.title} className="card-image" />
      
      <div className="card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        
        {/* Ovde mapiramo tehnologije (tagove) */}
        <div className="tags">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tag">{tech}</span>
          ))}
        </div>

        <div className="card-buttons">
            <a href={project.githubLink} target="_blank" rel="noreferrer">
              <button>Vidi Kod</button>
            </a>
            <a href={project.demoLink} target="_blank" rel="noreferrer">
              <button>Live Demo</button>
            </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

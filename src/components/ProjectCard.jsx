import React from 'react';

const ProjectCard = ({ project }) => {
    return (
        <div className="project-card">
            <div className="image-placeholder">
                {/* Mockup uses an 'X' box, for icon */}
                <span>✕</span>
            </div>
            <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
            </div>
        </div>
    );
};

export default ProjectCard;
import React from 'react';
import ProjectCard from './ProjectCard';

const ProjectList = ({ projects }) => {
    return (
        <div className="project-list-section">
            {projects.length === 0 ? (
                <p className="no-projects">No projects found.</p>
            ) : (
                projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))
            )}
        </div>
    );
};

export default ProjectList;
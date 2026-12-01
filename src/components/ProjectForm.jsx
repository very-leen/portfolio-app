import React, { useState } from 'react';

const ProjectForm = ({ onAddProject }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) return;

        // Create new project object
        const newProject = {
            id: Date.now(), // unique ID generation
            title: title,
            description: description,
        };

        onAddProject(newProject);

        // Clear form
        setTitle('');
        setDescription('');
    };

    return (
        <div className="form-section">
            <h2>Add Project</h2>
            <form onSubmit={handleSubmit} className="project-form">
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                    />
                </div>
                <button type="submit" className="add-btn">Add</button>
            </form>
        </div>
    );
};

export default ProjectForm;
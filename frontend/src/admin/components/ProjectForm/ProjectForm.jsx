import { useEffect, useState } from 'react';
import './ProjectForm.css';

function ProjectForm({ project = null, onSubmit, onCancel }) {
    const isEditing = Boolean(project);

    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        short_description: '',
        description: '',
        github_url: '',
        live_url: '',
        technologies: '',
        project_date: '',
        is_featured: false,
        image: null,
    });

    useEffect(() => {
        if (project) {
            setFormData({
                title: project.title || '',
                slug: project.slug || '',
                short_description: project.short_description || '',
                description: project.description || '',
                github_url: project.github_url || '',
                live_url: project.live_url || '',
                technologies: project.technologies || '',
                project_date: project.project_date
                    ? project.project_date.substring(0, 10)
                    : '',
                is_featured: Boolean(project.is_featured),
                image: null,
            });
        }
    }, [project]);

    function handleChange(e) {
        const { name, value, type, checked, files } = e.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]:
                type === 'checkbox'
                    ? checked
                    : type === 'file'
                        ? files[0] || null
                        : value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(formData);
    }

    return (
        <div className="project-form-overlay">

            <div className="project-form-container">

                {/* Header */}
                <div className="project-form-header">
                    <h2>
                        {isEditing ? 'Edit Project' : 'Add New Project'}
                    </h2>

                    <button
                        type="button"
                        onClick={onCancel}
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* Project Title */}
                    <div className="project-form-group">
                        <label htmlFor="title">Project Title</label>

                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Slug */}
                    <div className="project-form-group">
                        <label htmlFor="slug">Slug</label>

                        <input
                            type="text"
                            id="slug"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Short Description */}
                    <div className="project-form-group">
                        <label htmlFor="short_description">
                            Short Description
                        </label>

                        <textarea
                            id="short_description"
                            name="short_description"
                            value={formData.short_description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Full Description */}
                    <div className="project-form-group">
                        <label htmlFor="description">
                            Full Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                        />
                    </div>

                    {/* GitHub URL */}
                    <div className="project-form-group">
                        <label htmlFor="github_url">GitHub URL</label>

                        <input
                            type="url"
                            id="github_url"
                            name="github_url"
                            value={formData.github_url}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Live URL */}
                    <div className="project-form-group">
                        <label htmlFor="live_url">Live Demo URL</label>

                        <input
                            type="url"
                            id="live_url"
                            name="live_url"
                            value={formData.live_url}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Technologies */}
                    <div className="project-form-group">
                        <label htmlFor="technologies">Technologies</label>

                        <input
                            type="text"
                            id="technologies"
                            name="technologies"
                            value={formData.technologies}
                            onChange={handleChange}
                            placeholder="React, Laravel, MySQL"
                        />
                    </div>

                    {/* Project Date */}
                    <div className="project-form-group">
                        <label htmlFor="project_date">Project Date</label>

                        <input
                            type="date"
                            id="project_date"
                            name="project_date"
                            value={formData.project_date}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Current Image */}
                    {isEditing && project.image_url && (
                        <div className="project-form-group">
                            <label>Current Project Image</label>

                            <img
                                src={project.image_url}
                                alt={project.title}
                                style={{
                                    width: '150px',
                                    height: '100px',
                                    objectFit: 'cover',
                                    borderRadius: '8px',
                                }}
                            />
                        </div>
                    )}

                    {/* Project Image */}
                    <div className="project-form-group">
                        <label htmlFor="image">
                            {isEditing
                                ? 'Change Project Image (Optional)'
                                : 'Project Image'}
                        </label>

                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleChange}
                        />
                    </div>

                    {/* Featured Project */}
                    <div className="project-form-checkbox">
                        <input
                            type="checkbox"
                            id="is_featured"
                            name="is_featured"
                            checked={formData.is_featured}
                            onChange={handleChange}
                        />

                        <label htmlFor="is_featured">
                            Featured Project
                        </label>
                    </div>

                    {/* Actions */}
                    <div className="project-form-actions">

                        <button
                            type="button"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button type="submit">
                            {isEditing ? 'Save Changes' : 'Add Project'}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ProjectForm;

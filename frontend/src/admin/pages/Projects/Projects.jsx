
import { useEffect, useState } from 'react';

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete,
    apiUpload,
} from "../../../services/api.js";

import ProjectForm from "../../components/ProjectForm/ProjectForm.jsx";

import './Projects.css';

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    // Fetch projects
    useEffect(() => {
        fetchProjects();
    }, []);

    async function fetchProjects() {
        try {
            setLoading(true);
            setError('');

            const data = await apiGet('admin/projects');

            setProjects(data);

        } catch (error) {
            console.error('Failed to fetch projects:', error);
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    // Open Add Project Form
    function handleAddClick() {
        setEditingProject(null);
        setShowForm(true);
    }

    // Open Edit Project Form
    function handleEdit(project) {
        setEditingProject(project);
        setShowForm(true);
    }

    // Close Project Form
    function handleCloseForm() {
        setShowForm(false);
        setEditingProject(null);
    }

    // Save project: Add or Update
    async function handleSaveProject(formData) {
        try {
            const { image, ...projectData } = formData;

            let savedProject;

            if (editingProject) {

                // Update existing project
                const response = await apiPut(
                    `admin/projects/${editingProject.id}`,
                    projectData
                );

                savedProject = {
                    ...editingProject,
                    ...response.project,
                };

                // Upload new image if selected
                if (image) {
                    const uploadData = new FormData();

                    uploadData.append('image', image);

                    const uploadResponse = await apiUpload(
                        `projects/${editingProject.id}/image`,
                        uploadData
                    );

                    savedProject = {
                        ...savedProject,
                        image_url: uploadResponse.image_url,
                    };
                }

                // Update project in the list
                setProjects((currentProjects) =>
                    currentProjects.map((project) =>
                        project.id === editingProject.id
                            ? savedProject
                            : project
                    )
                );

                alert('Project updated successfully.');

            } else {

                // Create new project
                const response = await apiPost(
                    'admin/projects',
                    projectData
                );

                savedProject = response.project;

                // Upload image if selected
                if (image) {
                    const uploadData = new FormData();

                    uploadData.append('image', image);

                    const uploadResponse = await apiUpload(
                        `projects/${savedProject.id}/image`,
                        uploadData
                    );

                    savedProject = {
                        ...savedProject,
                        image_url: uploadResponse.image_url,
                    };
                }

                // Add project to the list
                setProjects((currentProjects) => [
                    savedProject,
                    ...currentProjects,
                ]);

                alert('Project created successfully.');
            }

            // Close form
            handleCloseForm();

        } catch (error) {
            console.error('Failed to save project:', error);

            alert(`Failed to save project: ${error.message}`);
        }
    }

    // Delete project
    async function handleDelete(project) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${project.title}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await apiDelete(`admin/projects/${project.id}`);

            setProjects((currentProjects) =>
                currentProjects.filter(
                    (item) => item.id !== project.id
                )
            );

            alert('Project deleted successfully.');

        } catch (error) {
            console.error('Failed to delete project:', error);

            alert(`Failed to delete project: ${error.message}`);
        }
    }

    // Loading state
    if (loading) {
        return (
            <div className="admin-projects-page">
                <p>Loading projects...</p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="admin-projects-page">
                <p className="error-message">{error}</p>

                <button onClick={fetchProjects}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="admin-projects-page">

            {/* Header */}
            <div className="admin-projects-header">
                <div>
                    <h1>Projects</h1>
                    <p>Manage your portfolio projects.</p>
                </div>

                <button
                    className="add-project-button"
                    onClick={handleAddClick}
                >
                    + Add Project
                </button>
            </div>

            {/* Projects List */}
            <div className="admin-projects-list">

                {projects.length === 0 ? (
                    <p>No projects found.</p>
                ) : (
                    projects.map((project) => (
                        <div
                            className="admin-project-card"
                            key={project.id}
                        >

                            {/* Project Image */}
                            {project.image_url && (
                                <div className="admin-project-image">
                                    <img
                                        src={project.image_url}
                                        alt={project.title}
                                    />
                                </div>
                            )}

                            {/* Project Information */}
                            <div className="admin-project-info">
                                <h3>{project.title}</h3>

                                <p>
                                    {project.short_description}
                                </p>

                                <p>
                                    <strong>Slug:</strong> {project.slug}
                                </p>

                                <p>
                                    <strong>Date:</strong>{' '}
                                    {project.project_date || 'Not specified'}
                                </p>

                                <p className="admin-project-technologies">
                                    <strong>Technologies:</strong>{' '}
                                    {project.technologies || 'Not specified'}
                                </p>

                                {project.is_featured && (
                                    <span className="featured-label">
                                        Featured
                                    </span>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="admin-project-actions">

                                <button
                                    className="edit-button"
                                    onClick={() => handleEdit(project)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(project)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))
                )}

            </div>

            {/* Add / Edit Project Form */}
            {showForm && (
                <ProjectForm
                    project={editingProject}
                    onCancel={handleCloseForm}
                    onSubmit={handleSaveProject}
                />
            )}

        </div>
    );
}

export default Projects;

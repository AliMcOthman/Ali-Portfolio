import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { apiGet } from '../../services/api.js';
import './ProjectDetails.css';

function ProjectDetails() {
    const { slug } = useParams();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        Promise.resolve()
            .then(() => apiGet('projects'))
            .then((projects) => {
                const foundProject = projects.find(
                    (item) => item.slug === slug
                );

                if (!foundProject) {
                    setError('Project not found.');
                    return;
                }

                setProject(foundProject);
            })
            .catch(() => {
                setError('Failed to load project.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, [slug]);

    if (loading) {
        return (
            <main className="project-status">
                <div className="project-status-content">
                    <div className="project-spinner"></div>
                    <p>Loading project...</p>
                </div>
            </main>
        );
    }

    if (error || !project) {
        return (
            <main className="project-status">
                <div className="project-error">
                    <p>{error || 'Project not found.'}</p>

                    <Link to="/" className="project-back-button">
                        ← Back to Portfolio
                    </Link>
                </div>
            </main>
        );
    }

    const technologies = project.technologies
        ? project.technologies
            .split(',')
            .map((tech) => tech.trim())
            .filter(Boolean)
        : [];

    return (
        <main className="project-details-page">
            <div className="project-details-glow"></div>

            <div className="project-details-container">

                {/* Back Button */}
                <Link to="/" className="project-back-button">
                    <span>←</span>
                    Back to Portfolio
                </Link>

                {/* Project Image */}
                {project.image_url && (
                    <div className="project-details-image">
                        <img
                            src={project.image_url}
                            alt={project.title}
                        />
                    </div>
                )}

                {/* Project Header */}
                <div className="project-details-header">

                    <p className="project-details-label">
                        Project Details
                    </p>

                    <h1>{project.title}</h1>

                    <p className="project-details-subtitle">
                        {project.short_description}
                    </p>

                </div>

                {/* Technologies */}
                {technologies.length > 0 && (
                    <div className="project-details-technologies">
                        {technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}
                    </div>
                )}

                {/* Project Content */}
                <div className="project-details-layout">

                    {/* Description */}
                    <section className="project-description-card">
                        <h2>About This Project</h2>

                        <p>
                            {project.description || 'No description available.'}
                        </p>
                    </section>

                    {/* Sidebar */}
                    <aside className="project-info-card">

                        <h2>Technologies</h2>

                        <div className="project-info-technologies">
                            {technologies.length > 0
                                ? technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))
                                : <p>Not specified</p>
                            }
                        </div>

                        <div className="project-info-links">

                            {project.github_url && (
                                <a
                                    href={project.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-github-link"
                                >
                                    View on GitHub ↗
                                </a>
                            )}

                            {project.live_url && (
                                <a
                                    href={project.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-live-link"
                                >
                                    Live Demo ↗
                                </a>
                            )}

                        </div>

                    </aside>

                </div>

            </div>
        </main>
    );
}

export default ProjectDetails;

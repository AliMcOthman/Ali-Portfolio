import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet, apiPost } from '../../services/api.js';
import Navbar from '../../components/Navbar.jsx';
import './Home.css';

function PageContainer({ children, className = '' }) {
    return (
        <div className={`page-container ${className}`}>
            {children}
        </div>
    );
}

function SectionTitle({ label, title, description }) {
    return (
        <div className="section-title">
            <p className="section-title-label">{label}</p>
            <h2>{title}</h2>

            {description && (
                <p className="section-title-description">{description}</p>
            )}
        </div>
    );
}

function Home() {
    const [personalInfo, setPersonalInfo] = useState(null);
    const [skills, setSkills] = useState([]);
    const [projects, setProjects] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Contact form states
    const [contactOpen, setContactOpen] = useState(false);
    const [contactLoading, setContactLoading] = useState(false);
    const [contactSuccess, setContactSuccess] = useState('');
    const [contactError, setContactError] = useState('');
    const [contactErrors, setContactErrors] = useState({});

    useEffect(() => {
        Promise.all([
            apiGet('personal-info'),
            apiGet('skills'),
            apiGet('projects'),
            apiGet('experiences'),
            apiGet('education'),
        ])
            .then(([personalData, skillsData, projectsData, experiencesData, educationData]) => {
                setPersonalInfo(personalData);
                setSkills(skillsData);
                setProjects(projectsData);
                setExperiences(experiencesData);
                setEducation(educationData);
            })
            .catch(() => setError('Failed to load portfolio data.'))
            .finally(() => setLoading(false));
    }, []);

    // Handle contact form submission
    async function handleContactSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = {
            name: formData.get('name').trim(),
            email: formData.get('email').trim(),
            subject: formData.get('subject'),
            message: formData.get('message').trim(),
        };

        setContactLoading(true);
        setContactSuccess('');
        setContactError('');
        setContactErrors({});

        try {
            await apiPost('messages', data);

            setContactSuccess(
                'Your message has been sent successfully. Thank you!'
            );

            form.reset();
        } catch (error) {
            if (error.status === 422) {
                setContactErrors(error.errors || {});
                setContactError(
                    'Please check the form fields and try again.'
                );
            } else {
                setContactError(
                    'Something went wrong. Please try again later.'
                );
            }
        } finally {
            setContactLoading(false);
        }
    }

    if (loading) {
        return (
            <main className="page-status">
                <div className="status-content">
                    <div className="loading-spinner"></div>
                    <p>Loading portfolio...</p>
                </div>
            </main>
        );
    }

    if (error) {
        return <main className="page-status error-message">{error}</main>;
    }

    return (
        <main className="home-page">
            <Navbar />

            {/* Hero */}
            <section id="home" className="hero-section">
                <div className="hero-glow hero-glow-left"></div>
                <div className="hero-glow hero-glow-right"></div>
                <div className="hero-grid"></div>

                <PageContainer className="hero-container">
                    <div className="hero-content">
                        <div className="availability-badge">
                            <span className="availability-dot"></span>
                            Available for opportunities
                        </div>

                        <div className="hero-heading">
                            <p className="hero-intro">Hello, I'm</p>
                            <h1>
                                {personalInfo?.name || 'Ali Al-Ali'}
                                <span>.</span>
                            </h1>
                        </div>

                        <h2 className="hero-job-title">
                            {personalInfo?.job_title || 'Full-Stack Developer'}
                        </h2>

                        <p className="hero-description">
                            {personalInfo?.about}
                        </p>

                        {personalInfo?.location && (
                            <div className="hero-location">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>

                                {personalInfo.location}
                            </div>
                        )}


                        <div className="hero-actions">
                            <a href="#projects" className="button button-primary">
                                Explore My Work <span>↗</span>
                            </a>

                            <a href="#contact" className="button button-outline">
                                Contact Me
                            </a>

                            {personalInfo?.cv_url && (
                                <a
                                    href={
                                        personalInfo.cv_url.startsWith('http')
                                            ? personalInfo.cv_url
                                            : `/storage/${personalInfo.cv_url}`
                                    }
                                    className="button button-outline"
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Download CV ↓
                                </a>
                            )}
                        </div>


                        {(personalInfo?.github_url || personalInfo?.linkedin_url) && (
                            <div className="hero-socials">
                                {personalInfo?.github_url && (
                                    <a
                                        href={personalInfo.github_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub ↗
                                    </a>
                                )}

                                {personalInfo?.linkedin_url && (
                                    <a
                                        href={personalInfo.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        LinkedIn ↗
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="hero-image-area">
                        <div className="hero-image-glow"></div>

                        <div className="hero-image-card">

                            <img
                                src={
                                    personalInfo?.profile_image
                                        ? personalInfo.profile_image.startsWith('http')
                                            ? personalInfo.profile_image
                                            : `/storage/${personalInfo.profile_image}`
                                        : '/images/profile.jpg'
                                }
                                alt={personalInfo?.name || 'Profile'}
                            />


                            <div className="hero-image-caption">
                                <span className="caption-icon">⌘</span>

                                <div>
                                    <small>Focused on</small>
                                    <strong>Web Development</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </PageContainer>
            </section>

            {/* Skills */}
            <section id="skills" className="home-section home-section-alt">
                <PageContainer>
                    <SectionTitle
                        label="My Expertise"
                        title="Technologies I Work With"
                        description="A selection of technologies and tools I use to build reliable, modern web applications."
                    />

                    <div className="skills-grid">
                        {skills.map((skill) => (
                            <article key={skill.id} className="skill-card">
                                <div className="skill-card-top">
                                    <div className="skill-icon">
                                        {skill.name?.charAt(0)}
                                    </div>

                                    <span className="skill-level">
                                        {skill.level}
                                    </span>
                                </div>

                                <div>
                                    <h3>{skill.name}</h3>
                                    <p>{skill.category}</p>
                                </div>

                                <div className="skill-progress">
                                    <span></span>
                                </div>
                            </article>
                        ))}
                    </div>
                </PageContainer>
            </section>

            {/* Experience */}
            <section id="experience" className="home-section">
                <PageContainer>
                    <SectionTitle
                        label="Career Journey"
                        title="Work Experience"
                        description="My professional journey, the roles I've taken on, and the experience I've gained along the way."
                    />

                    <div className="experience-list">
                        {experiences.map((experience) => (
                            <article
                                key={experience.id}
                                className="experience-card"
                            >
                                <div className="experience-date">
                                    {experience.start_date
                                        ? new Date(experience.start_date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            year: 'numeric',
                                        })
                                        : ''}
                                    {' — '}
                                    {experience.is_current
                                        ? 'Present'
                                        : experience.end_date
                                            ? new Date(experience.end_date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                year: 'numeric',
                                            })
                                            : ''}
                                </div>

                                <div className="experience-details">
                                    <h3>{experience.position}</h3>

                                    <p className="experience-company">
                                        {experience.company}
                                    </p>

                                    {experience.location && (
                                        <p className="experience-location">
                                            {experience.location}
                                        </p>
                                    )}

                                    {experience.description && (
                                        <p className="experience-description">
                                            {experience.description}
                                        </p>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </PageContainer>
            </section>

            {/* Education */}
            <section id="education" className="home-section home-section-alt">
                <PageContainer>
                    <SectionTitle
                        label="Academic Background"
                        title="Education"
                        description="The academic foundation behind my technical knowledge and development skills."
                    />

                    <div className="education-grid">
                        {education.map((item) => (
                            <article key={item.id} className="education-card">
                                <div className="education-icon">🎓</div>

                                <div>
                                    <h3>{item.degree}</h3>
                                    <p className="education-field">
                                        {item.field_of_study}
                                    </p>
                                </div>

                                <div className="education-institution">
                                    <strong>{item.institution}</strong>

                                    {item.location && (
                                        <span> · {item.location}</span>
                                    )}
                                </div>

                                <p className="education-date">
                                    {item.start_date
                                        ? new Date(item.start_date).getFullYear()
                                        : ''}
                                    {item.start_date && ' — '}
                                    {item.end_date
                                        ? new Date(item.end_date).getFullYear()
                                        : 'Present'}
                                </p>

                                {item.description && (
                                    <p className="education-description">
                                        {item.description}
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                </PageContainer>
            </section>

            {/* Projects */}
            <section id="projects" className="home-section">
                <PageContainer>
                    <SectionTitle
                        label="Selected Work"
                        title="Featured Projects"
                        description="A collection of projects that showcase my approach to problem-solving, development, and building useful digital products."
                    />

                    <div className="projects-grid">
                        {projects.map((project) => (
                            <article key={project.id} className="project-card">
                                <Link
                                    to={`/projects/${project.slug}`}
                                    className="project-image"
                                >
                                    {project.image_url ? (
                                        <img
                                            src={project.image_url}
                                            alt={project.title}
                                        />
                                    ) : (
                                        <div className="project-placeholder">
                                            {project.title?.charAt(0)}
                                        </div>
                                    )}
                                </Link>

                                <div className="project-content">
                                    <div className="project-label">
                                        <span>Featured Project</span>
                                        <span className="project-arrow">↗</span>
                                    </div>

                                    <Link to={`/projects/${project.slug}`}>
                                        <h3>{project.title}</h3>
                                    </Link>

                                    <p className="project-description">
                                        {project.short_description}
                                    </p>

                                    {project.technologies && (
                                        <div className="project-technologies">
                                            {project.technologies
                                                .split(',')
                                                .map((tech) => tech.trim())
                                                .filter(Boolean)
                                                .map((tech) => (
                                                    <span key={tech}>
                                                        {tech}
                                                    </span>
                                                ))}
                                        </div>
                                    )}

                                    <div className="project-footer">
                                        <Link to={`/projects/${project.slug}`}>
                                            View Project →
                                        </Link>

                                        {project.github_url && (
                                            <a
                                                href={project.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                GitHub ↗
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </PageContainer>
            </section>

            {/* Contact */}
            <section id="contact" className="home-section home-section-alt">
                <PageContainer>
                    <div className="contact-card">
                        <div className="contact-content">
                            <p className="contact-label">Get In Touch</p>

                            <h2>Have a project in mind?</h2>

                            <p>
                                I'm always interested in discussing new projects,
                                creative ideas, and opportunities to build something great.
                            </p>

                            <button
                                type="button"
                                className="button button-primary"
                                onClick={() => {
                                    setContactOpen(true);
                                    setContactSuccess('');
                                    setContactError('');
                                    setContactErrors({});
                                }}
                            >
                                Let's Talk →
                            </button>

                            {contactSuccess && (
                                <p className="contact-success">
                                    {contactSuccess}
                                </p>
                            )}

                            {(personalInfo?.github_url || personalInfo?.linkedin_url) && (
                                <div className="contact-socials">
                                    {personalInfo?.github_url && (
                                        <a
                                            href={personalInfo.github_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            GitHub ↗
                                        </a>
                                    )}

                                    {personalInfo?.linkedin_url && (
                                        <a
                                            href={personalInfo.linkedin_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            LinkedIn ↗
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </PageContainer>

                {/* Contact Form Panel */}
                {contactOpen && (
                    <div
                        className="contact-overlay"
                        onClick={() => {
                            if (!contactLoading) {
                                setContactOpen(false);
                            }
                        }}
                    >
                        <div
                            className="contact-panel"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="contact-panel-header">
                                <div>
                                    <p className="contact-label">
                                        GET IN TOUCH
                                    </p>

                                    <h2>Send Me a Message</h2>
                                </div>

                                <button
                                    type="button"
                                    className="contact-close"
                                    onClick={() => setContactOpen(false)}
                                    disabled={contactLoading}
                                    aria-label="Close contact form"
                                >
                                    ×
                                </button>
                            </div>

                            <form
                                className="contact-form"
                                onSubmit={handleContactSubmit}
                            >
                                {contactSuccess && (
                                    <p className="contact-success">
                                        {contactSuccess}
                                    </p>
                                )}

                                {contactError && (
                                    <p className="contact-error">
                                        {contactError}
                                    </p>
                                )}

                                <label>
                                    Your Name
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        required
                                        disabled={contactLoading}
                                    />
                                    {contactErrors.name && (
                                        <span className="contact-field-error">
                                            {contactErrors.name[0]}
                                        </span>
                                    )}
                                </label>

                                <label>
                                    Email Address
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        required
                                        disabled={contactLoading}
                                    />
                                    {contactErrors.email && (
                                        <span className="contact-field-error">
                                            {contactErrors.email[0]}
                                        </span>
                                    )}
                                </label>

                                <label>
                                    Subject
                                    <select
                                        name="subject"
                                        required
                                        defaultValue=""
                                        disabled={contactLoading}
                                    >
                                        <option value="" disabled>
                                            Select a subject
                                        </option>

                                        <option value="Job Opportunity">
                                            Job Opportunity
                                        </option>

                                        <option value="Project Inquiry">
                                            Project Inquiry
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                    {contactErrors.subject && (
                                        <span className="contact-field-error">
                                            {contactErrors.subject[0]}
                                        </span>
                                    )}
                                </label>

                                <label>
                                    Your Message
                                    <textarea
                                        name="message"
                                        rows="5"
                                        placeholder="Write your message..."
                                        required
                                        disabled={contactLoading}
                                    />
                                    {contactErrors.message && (
                                        <span className="contact-field-error">
                                            {contactErrors.message[0]}
                                        </span>
                                    )}
                                </label>

                                <button
                                    type="submit"
                                    className="button button-primary"
                                    disabled={contactLoading}
                                >
                                    {contactLoading
                                        ? 'Sending...'
                                        : 'Send Message →'}
                                </button>

                                <p className="contact-form-note">
                                    Your message will be sent securely.
                                </p>
                            </form>
                        </div>
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <PageContainer className="footer-content">
                    <a href="#home" className="footer-logo">
                        Ali<span>.</span>
                    </a>

                    <p>
                        © {new Date().getFullYear()} {personalInfo?.name || 'Ali Al-Ali'}.
                        All rights reserved.
                    </p>

                    <div className="footer-links">
                        <a href="#home">Back to top ↑</a>


                    </div>
                </PageContainer>
            </footer>
        </main>
    );
}

export default Home;


import { useEffect, useState } from 'react';

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete,
} from '../../../services/api.js';

import ExperienceForm from '../../components/ExperienceForm/ExperienceForm.jsx';

import './Experience.css';

function Experience() {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingExperience, setEditingExperience] = useState(null);

    useEffect(() => {
        fetchExperiences();
    }, []);

    async function fetchExperiences() {
        try {
            setLoading(true);
            setError('');

            const data = await apiGet('admin/experiences');
            setExperiences(data);
        } catch (error) {
            console.error('Failed to fetch experiences:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    function formatDate(date) {
        if (!date) return 'N/A';

        const datePart = date.split('T')[0];
        const [year, month, day] = datePart.split('-');

        if (!year || !month || !day) return date;

        return `${day}.${month}.${year}`;
    }

    async function handleAddExperience(formData) {
        try {
            await apiPost('admin/experiences', formData);

            setShowForm(false);
            setSuccess('Experience added successfully!');

            await fetchExperiences();

            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to add experience:', error);
            alert(error.message);
        }
    }

    async function handleUpdateExperience(formData) {
        try {
            await apiPut(
                `admin/experiences/${editingExperience.id}`,
                formData
            );

            setEditingExperience(null);
            setSuccess('Experience updated successfully!');

            await fetchExperiences();

            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to update experience:', error);
            alert(error.message);
        }
    }

    async function handleDeleteExperience(experienceId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this experience?'
        );

        if (!confirmed) return;

        try {
            await apiDelete(`admin/experiences/${experienceId}`);

            setSuccess('Experience deleted successfully!');

            await fetchExperiences();

            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to delete experience:', error);
            alert(error.message);
        }
    }

    if (loading) {
        return <p>Loading experiences...</p>;
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>
                <button onClick={fetchExperiences}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="admin-experience-page">
            <div className="admin-experience-header">
                <div>
                    <h1>Experience</h1>
                    <p>Manage your professional work experience.</p>
                </div>

                <button
                    className="add-experience-btn"
                    onClick={() => {
                        setEditingExperience(null);
                        setShowForm(true);
                    }}
                >
                    + Add Experience
                </button>
            </div>

            {success && (
                <div className="success-message">{success}</div>
            )}

            {(showForm || editingExperience) && (
                <ExperienceForm
                    experience={editingExperience}
                    onSubmit={
                        editingExperience
                            ? handleUpdateExperience
                            : handleAddExperience
                    }
                    onCancel={() => {
                        setShowForm(false);
                        setEditingExperience(null);
                    }}
                />
            )}

            <div className="admin-experience-list">
                {experiences.length === 0 ? (
                    <p>No experience records found.</p>
                ) : (
                    experiences.map((item) => (
                        <div
                            key={item.id}
                            className="admin-experience-card"
                        >
                            <h3>{item.position}</h3>
                            <p>{item.company}</p>
                            <p>{item.location}</p>

                            <p>
                                {formatDate(item.start_date)} –{' '}
                                {item.is_current
                                    ? 'Present'
                                    : formatDate(item.end_date)}
                            </p>

                            {item.is_current && (
                                <span className="current-job-label">
                                    Current Position
                                </span>
                            )}

                            <div className="experience-actions">
                                <button
                                    className="edit-experience-btn"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingExperience(item);
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-experience-btn"
                                    onClick={() =>
                                        handleDeleteExperience(item.id)
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Experience;

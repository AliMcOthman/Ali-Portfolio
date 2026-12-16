import { useEffect, useState } from 'react';

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete,
} from '../../../services/api.js';

import EducationForm from '../../components/EducationForm/EducationForm.jsx';

import './Education.css';

function Education() {
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingEducation, setEditingEducation] = useState(null);

    useEffect(() => {
        fetchEducation();
    }, []);

    // Fetch education
    async function fetchEducation() {
        try {
            setLoading(true);
            setError('');

            const data = await apiGet('admin/education');

            setEducation(data);
        } catch (error) {
            console.error('Failed to fetch education:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    // Add education
    async function handleAddEducation(formData) {
        try {
            await apiPost('admin/education', formData);

            setShowForm(false);
            setSuccess('Education added successfully!');

            await fetchEducation();

            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to add education:', error);
            alert(error.message);
        }
    }

    // Update education
    async function handleUpdateEducation(formData) {
        try {
            await apiPut(
                `admin/education/${editingEducation.id}`,
                formData
            );

            setEditingEducation(null);
            setSuccess('Education updated successfully!');

            await fetchEducation();

            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to update education:', error);
            alert(error.message);
        }
    }

    // Delete education
    async function handleDeleteEducation(educationId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this education record?'
        );

        if (!confirmed) return;

        try {
            await apiDelete(`admin/education/${educationId}`);

            setSuccess('Education deleted successfully!');

            await fetchEducation();

            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to delete education:', error);
            alert(error.message);
        }
    }

    if (loading) {
        return <p>Loading education...</p>;
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>
                <button onClick={fetchEducation}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="admin-education-page">

            <div className="admin-education-header">
                <div>
                    <h1>Education</h1>
                    <p>Manage your education and qualifications.</p>
                </div>

                <button
                    className="add-education-btn"
                    onClick={() => {
                        setEditingEducation(null);
                        setShowForm(true);
                    }}
                >
                    + Add Education
                </button>
            </div>

            {success && (
                <div className="success-message">
                    {success}
                </div>
            )}

            {(showForm || editingEducation) && (
                <EducationForm
                    education={editingEducation}
                    onSubmit={
                        editingEducation
                            ? handleUpdateEducation
                            : handleAddEducation
                    }
                    onCancel={() => {
                        setShowForm(false);
                        setEditingEducation(null);
                    }}
                />
            )}

            <div className="admin-education-list">
                {education.length === 0 ? (
                    <p>No education records found.</p>
                ) : (
                    education.map((item) => (
                        <div
                            key={item.id}
                            className="admin-education-card"
                        >
                            <h3>{item.degree}</h3>
                            <p>{item.institution}</p>
                            <p>{item.field_of_study}</p>
                            <p>{item.location}</p>

                            <div className="education-actions">
                                <button
                                    className="edit-education-btn"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingEducation(item);
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-education-btn"
                                    onClick={() =>
                                        handleDeleteEducation(item.id)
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

export default Education;

import { useEffect, useState } from 'react';

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete,
} from '../../../services/api.js';

import SkillForm from '../../components/SkillForm/SkillForm.jsx';

import './Skills.css';

function Skills() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);

    useEffect(() => {
        fetchSkills();
    }, []);

    // Fetch skills
    async function fetchSkills() {
        try {
            setLoading(true);
            setError('');

            const data = await apiGet('admin/skills');

            setSkills(data);

        } catch (error) {
            console.error('Failed to fetch skills:', error);
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    // Add skill
    async function handleAddSkill(formData) {
        try {
            await apiPost('admin/skills', formData);

            setShowForm(false);

            setSuccess('Skill added successfully!');

            await fetchSkills();

            setTimeout(() => {
                setSuccess('');
            }, 3000);

        } catch (error) {
            console.error('Failed to add skill:', error);
            alert(error.message);
        }
    }

    // Update skill
    async function handleUpdateSkill(formData) {
        try {
            await apiPut(
                `admin/skills/${editingSkill.id}`,
                formData
            );

            setEditingSkill(null);

            setSuccess('Skill updated successfully!');

            await fetchSkills();

            setTimeout(() => {
                setSuccess('');
            }, 3000);

        } catch (error) {
            console.error('Failed to update skill:', error);
            alert(error.message);
        }
    }

    // Delete skill
    async function handleDeleteSkill(skillId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this skill?'
        );

        if (!confirmed) {
            return;
        }

        try {
            await apiDelete(`admin/skills/${skillId}`);

            setSuccess('Skill deleted successfully!');

            await fetchSkills();

            setTimeout(() => {
                setSuccess('');
            }, 3000);

        } catch (error) {
            console.error('Failed to delete skill:', error);
            alert(error.message);
        }
    }

    if (loading) {
        return <p>Loading skills...</p>;
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>
                <button onClick={fetchSkills}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="admin-skills-page">

            <div className="admin-skills-header">
                <div>
                    <h1>Skills</h1>
                    <p>Manage your professional skills.</p>
                </div>

                <button
                    className="add-skill-btn"
                    onClick={() => {
                        setEditingSkill(null);
                        setShowForm(true);
                    }}
                >
                    + Add Skill
                </button>
            </div>

            {success && (
                <div className="success-message">
                    {success}
                </div>
            )}

            {(showForm || editingSkill) && (
                <SkillForm
                    skill={editingSkill}
                    onSubmit={
                        editingSkill
                            ? handleUpdateSkill
                            : handleAddSkill
                    }
                    onCancel={() => {
                        setShowForm(false);
                        setEditingSkill(null);
                    }}
                />
            )}

            <div className="admin-skills-list">
                {skills.length === 0 ? (
                    <p>No skills found.</p>
                ) : (
                    skills.map((skill) => (
                        <div
                            key={skill.id}
                            className="admin-skill-card"
                        >
                            <h3>{skill.name}</h3>
                            <p>{skill.category}</p>
                            <p>{skill.level}</p>

                            <div className="skill-actions">
                                <button
                                    className="edit-skill-btn"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingSkill(skill);
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-skill-btn"
                                    onClick={() => handleDeleteSkill(skill.id)}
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

export default Skills;

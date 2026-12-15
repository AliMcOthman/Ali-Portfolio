
import { useState, useEffect } from 'react';

import './SkillForm.css';

function SkillForm({ skill, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        level: '',
        description: '',
        sort_order: 0,
    });

    // Fill the form when editing a skill
    useEffect(() => {
        if (skill) {
            setFormData({
                name: skill.name || '',
                category: skill.category || '',
                level: skill.level || '',
                description: skill.description || '',
                sort_order: skill.sort_order ?? 0,
            });
        } else {
            setFormData({
                name: '',
                category: '',
                level: '',
                description: '',
                sort_order: 0,
            });
        }
    }, [skill]);

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }

    // Submit form
    function handleSubmit(e) {
        e.preventDefault();

        onSubmit({
            ...formData,
            sort_order: Number(formData.sort_order),
        });
    }

    return (
        <form className="skill-form" onSubmit={handleSubmit}>
            <h2>{skill ? 'Edit Skill' : 'Add New Skill'}</h2>

            <div className="form-group">
                <label>Skill Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Category</label>
                <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Level</label>
                <input
                    type="text"
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Sort Order</label>
                <input
                    type="number"
                    name="sort_order"
                    min="0"
                    value={formData.sort_order}
                    onChange={handleChange}
                />
            </div>

            <div className="form-actions">
                <button type="submit">
                    {skill ? 'Update Skill' : 'Save Skill'}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default SkillForm;

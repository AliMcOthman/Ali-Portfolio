
import { useState, useEffect } from 'react';

import './ExperienceForm.css';

function ExperienceForm({ experience, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        company: '',
        position: '',
        location: '',
        description: '',
        start_date: '',
        end_date: '',
        is_current: false,
    });

    useEffect(() => {
        if (experience) {
            setFormData({
                company: experience.company || '',
                position: experience.position || '',
                location: experience.location || '',
                description: experience.description || '',
                start_date: experience.start_date
                    ? experience.start_date.substring(0, 10)
                    : '',
                end_date: experience.end_date
                    ? experience.end_date.substring(0, 10)
                    : '',
                is_current: Boolean(experience.is_current),
            });
        } else {
            setFormData({
                company: '',
                position: '',
                location: '',
                description: '',
                start_date: '',
                end_date: '',
                is_current: false,
            });
        }
    }, [experience]);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(formData);
    }

    return (
        <form className="experience-form" onSubmit={handleSubmit}>
            <h2>
                {experience ? 'Edit Experience' : 'Add New Experience'}
            </h2>

            <div className="form-group">
                <label>Company</label>
                <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Position</label>
                <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Location</label>
                <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Start Date</label>
                <input
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleChange}
                />
            </div>

            {!formData.is_current && (
                <div className="form-group">
                    <label>End Date</label>
                    <input
                        type="date"
                        name="end_date"
                        value={formData.end_date}
                        onChange={handleChange}
                        min={formData.start_date || undefined}
                    />
                </div>
            )}

            <div className="form-group checkbox-group">
                <label>
                    <input
                        type="checkbox"
                        name="is_current"
                        checked={formData.is_current}
                        onChange={handleChange}
                    />
                    I currently work here
                </label>
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                />
            </div>

            <div className="form-actions">
                <button type="submit">
                    {experience ? 'Update Experience' : 'Save Experience'}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default ExperienceForm;

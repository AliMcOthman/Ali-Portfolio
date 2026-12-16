import { useState, useEffect } from 'react';

import './EducationForm.css';

function EducationForm({ education, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        institution: '',
        degree: '',
        field_of_study: '',
        location: '',
        description: '',
        start_date: '',
        end_date: '',
    });

    useEffect(() => {
        if (education) {
            setFormData({
                institution: education.institution || '',
                degree: education.degree || '',
                field_of_study: education.field_of_study || '',
                location: education.location || '',
                description: education.description || '',
                start_date: education.start_date
                    ? education.start_date.substring(0, 10)
                    : '',
                end_date: education.end_date
                    ? education.end_date.substring(0, 10)
                    : '',
            });
        } else {
            setFormData({
                institution: '',
                degree: '',
                field_of_study: '',
                location: '',
                description: '',
                start_date: '',
                end_date: '',
            });
        }
    }, [education]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        onSubmit(formData);
    }

    return (
        <form className="education-form" onSubmit={handleSubmit}>

            <h2>
                {education ? 'Edit Education' : 'Add New Education'}
            </h2>

            <div className="form-group">
                <label>Institution</label>
                <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Degree</label>
                <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Field of Study</label>
                <input
                    type="text"
                    name="field_of_study"
                    value={formData.field_of_study}
                    onChange={handleChange}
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
                    {education ? 'Update Education' : 'Save Education'}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>

        </form>
    );
}

export default EducationForm;

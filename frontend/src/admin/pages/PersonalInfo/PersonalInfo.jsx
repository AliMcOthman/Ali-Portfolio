import { useEffect, useState } from 'react';

import {
    apiGet,
    apiPut,
    apiUpload,
} from '../../../services/api.js';

import './PersonalInfo.css';

function PersonalInfo() {
    const [personalInfo, setPersonalInfo] = useState({
        name: '',
        job_title: '',
        about: '',
        email: '',
        phone: '',
        location: '',
        linkedin_url: '',
        github_url: '',
        cv_url: '',
        profile_image: '',
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [profileImage, setProfileImage] = useState(null);
    const [cvFile, setCvFile] = useState(null);

    useEffect(() => {
        fetchPersonalInfo();
    }, []);

    async function fetchPersonalInfo() {
        try {
            setLoading(true);
            setError('');

            const data = await apiGet('admin/personal-info');

            if (data) {
                setPersonalInfo(data);
            }
        } catch (error) {
            console.error('Failed to fetch personal info:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setPersonalInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setSuccess('');

            const {
                name,
                job_title,
                about,
                email,
                phone,
                location,
                linkedin_url,
                github_url,
            } = personalInfo;

            await apiPut('admin/personal-info', {
                name,
                job_title,
                about,
                email,
                phone,
                location,
                linkedin_url,
                github_url,
            });

            setSuccess('Personal information updated successfully!');
        } catch (error) {
            console.error('Failed to update personal info:', error);
            alert(error.message);
        }
    }

    async function handleProfileImageUpload(e) {
        e.preventDefault();

        if (!profileImage) {
            alert('Please select a profile image first.');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('profile_image', profileImage);

            const result = await apiUpload(
                'admin/personal-info/profile-image',
                formData
            );

            setPersonalInfo((prev) => ({
                ...prev,
                profile_image: result.profile_image,
            }));

            setProfileImage(null);
            e.target.reset();

            setSuccess('Profile image uploaded successfully!');
        } catch (error) {
            console.error('Failed to upload profile image:', error);
            alert(error.message);
        }
    }

    async function handleCvUpload(e) {
        e.preventDefault();

        if (!cvFile) {
            alert('Please select a CV file first.');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('cv', cvFile);

            const result = await apiUpload(
                'admin/personal-info/cv',
                formData
            );

            setPersonalInfo((prev) => ({
                ...prev,
                cv_url: result.cv_url,
            }));

            setCvFile(null);
            e.target.reset();

            setSuccess('CV uploaded successfully!');
        } catch (error) {
            console.error('Failed to upload CV:', error);
            alert(error.message);
        }
    }

    const fileUrl = (path) => {
        if (!path) return '';

        if (path.startsWith('http')) {
            return path;
        }

        const storageBaseUrl = import.meta.env.VITE_STORAGE_URL || '';

        return `${storageBaseUrl}/storage/${path.replace(/^\/+/, '')}`;
    };

    if (loading) {
        return <p>Loading personal information...</p>;
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>
                <button onClick={fetchPersonalInfo}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="admin-personal-info-page">
            <div className="admin-personal-info-header">
                <h1>Personal Information</h1>
                <p>Manage your personal profile and contact details.</p>
            </div>

            {success && (
                <div className="success-message">{success}</div>
            )}

            <div className="personal-info-layout">
                <form
                    className="personal-info-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={personalInfo.name || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Job Title</label>
                        <input
                            type="text"
                            name="job_title"
                            value={personalInfo.job_title || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={personalInfo.email || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={personalInfo.phone || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            value={personalInfo.location || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>LinkedIn URL</label>
                        <input
                            type="url"
                            name="linkedin_url"
                            value={personalInfo.linkedin_url || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>GitHub URL</label>
                        <input
                            type="url"
                            name="github_url"
                            value={personalInfo.github_url || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>About</label>
                        <textarea
                            name="about"
                            value={personalInfo.about || ''}
                            onChange={handleChange}
                            rows="5"
                        />
                    </div>

                    <button
                        type="submit"
                        className="save-personal-info-btn"
                    >
                        Save Changes
                    </button>
                </form>

                <div className="personal-info-sidebar">
                    <div className="personal-info-upload-section">
                        <h2>Profile Image</h2>

                        {personalInfo.profile_image ? (
                            <img
                                src={fileUrl(personalInfo.profile_image)}
                                alt="Profile"
                                className="current-profile-image"
                            />
                        ) : (
                            <div className="no-profile-image">
                                No profile image uploaded
                            </div>
                        )}

                        <form onSubmit={handleProfileImageUpload}>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) =>
                                    setProfileImage(e.target.files[0] || null)
                                }
                            />

                            <button type="submit">
                                Upload Profile Image
                            </button>
                        </form>
                    </div>

                    <div className="personal-info-upload-section">
                        <h2>Curriculum Vitae (CV)</h2>

                        {personalInfo.cv_url ? (
                            <div className="current-cv">
                                <span className="current-cv-label">
                                    Current CV
                                </span>

                                <a
                                    href={fileUrl(personalInfo.cv_url)}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View CV
                                </a>
                            </div>
                        ) : (
                            <p className="no-cv-message">
                                No CV uploaded yet.
                            </p>
                        )}

                        <form onSubmit={handleCvUpload}>
                            <input
                                type="file"
                                accept="application/pdf"
                                onChange={(e) =>
                                    setCvFile(e.target.files[0] || null)
                                }
                            />

                            <button type="submit">
                                Upload CV
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PersonalInfo;

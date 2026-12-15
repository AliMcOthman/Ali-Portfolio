import { useEffect, useState } from 'react';
import { apiGet } from '../../services/api.js';
import './Dashboard.css';

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchDashboard() {
            try {
                const data = await apiGet('admin/dashboard');
                setStats(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboard();
    }, []);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>Failed to load dashboard: {error}</p>;
    }

    const statCards = [
        {
            title: 'Total Projects',
            value: stats.projects,
            icon: '▦',
            description: 'Projects in your portfolio',
        },
        {
            title: 'Total Skills',
            value: stats.skills,
            icon: '✧',
            description: 'Technologies and tools',
        },
        {
            title: 'Work Experience',
            value: stats.experiences,
            icon: '▤',
            description: 'Professional experiences',
        },
        {
            title: 'Messages',
            value: stats.messages,
            icon: '✉',
            description: `${stats.unread_messages} unread messages`,
        },
    ];

    return (
        <div className="dashboard-page">
            <div className="dashboard-welcome">
                <div>
                    <h2>Welcome back, Ali! 👋</h2>
                    <p>Here's an overview of your portfolio.</p>
                </div>

                <span className="dashboard-date">Admin Dashboard</span>
            </div>

            <div className="dashboard-stats">
                {statCards.map((stat) => (
                    <article
                        className="dashboard-stat-card"
                        key={stat.title}
                    >
                        <div className="dashboard-stat-top">
                            <span>{stat.title}</span>
                            <div className="dashboard-stat-icon">
                                {stat.icon}
                            </div>
                        </div>

                        <h3>{stat.value}</h3>
                        <p>{stat.description}</p>
                    </article>
                ))}
            </div>

            <div className="dashboard-bottom">
                <div className="dashboard-panel">
                    <h3>Quick Overview</h3>
                    <p>
                        Manage your portfolio content from one central place.
                    </p>
                </div>

                <div className="dashboard-panel">
                    <h3>Getting Started</h3>
                    <p>
                        Use the sidebar to manage your personal information,
                        skills, experience, education, projects and messages.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;

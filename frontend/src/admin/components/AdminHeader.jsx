
import './AdminHeader.css';

function AdminHeader() {
    return (
        <header className="admin-header">
            <div className="admin-header-title">
                <h1>Dashboard</h1>
                <p>Welcome back! Here's what's happening with your portfolio.</p>
            </div>

            <div className="admin-header-user">
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-view-website"
                >
                    View Website ↗
                </a>

                <div className="admin-user-avatar">
                    A
                </div>

                <div className="admin-user-info">
                    <strong>Ali Al-Ali</strong>
                    <span>Administrator</span>
                </div>
            </div>
        </header>
    );
}

export default AdminHeader;

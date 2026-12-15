
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem('admin_token');
        navigate('/admin/login', { replace: true });
    }

    const menuItems = [
        { label: 'Dashboard', path: '/admin', icon: '⌂' },
        { label: 'Personal Information', path: '/admin/personal-info', icon: '♙' },
        { label: 'Skills', path: '/admin/skills', icon: '✧' },
        { label: 'Experience', path: '/admin/experience', icon: '▤' },
        { label: 'Education', path: '/admin/education', icon: '▣' },
        { label: 'Projects', path: '/admin/projects', icon: '▦' },
        { label: 'Messages', path: '/admin/messages', icon: '✉' },
    ];

    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar-brand">
                <h2>Ali<span>.</span></h2>
                <p>Admin Panel</p>
            </div>

            <div className="admin-sidebar-menu">
                <p className="admin-sidebar-heading">MAIN MENU</p>

                <nav>
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={({ isActive }) =>
                                `admin-sidebar-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <span className="admin-sidebar-icon">
                                {item.icon}
                            </span>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="admin-sidebar-footer">
                <button
                    type="button"
                    className="admin-logout-button"
                    onClick={handleLogout}
                >
                    <span>↪</span>
                    Logout
                </button>

                <p>© 2026 Ali Portfolio</p>
            </div>
        </aside>
    );
}

export default Sidebar;

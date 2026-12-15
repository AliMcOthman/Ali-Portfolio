import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import AdminHeader from '../components/AdminHeader.jsx';
import './AdminLayout.css';

function AdminLayout() {
    return (
        <div className="admin-layout">
            <Sidebar />

            <div className="admin-main">
                <AdminHeader />

                <div className="admin-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default AdminLayout;

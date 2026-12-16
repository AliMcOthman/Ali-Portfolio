import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/Home/Home.jsx';
import ProjectDetails from './pages/ProjectDetails/ProjectDetails.jsx';

import AdminLayout from './admin/layout/AdminLayout.jsx';
import Dashboard from './admin/pages/Dashboard.jsx';
import Login from './admin/pages/Login/Login.jsx';
import ProtectedRoute from "./admin/components/ProtectedRoute.jsx";

import './App.css';
import Projects from "./admin/pages/Projects/Projects.jsx";
import Skills from "./admin/pages/Skills/Skills.jsx";
import Education from "./admin/pages/Education/Education.jsx";
import Experience from "./admin/pages/Experience/Experience.jsx";
import PersonalInfo from "./admin/pages/PersonalInfo/PersonalInfo.jsx";
import Messages from "./admin/pages/Messages/Messages.jsx";

function App() {
    return (
        <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />

            {/* Admin Login */}
            <Route path="/admin/login" element={<Login />} />

            {/* Protected Admin Pages */}
            <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="skills" element={<Skills />} />
                    <Route path="education" element={<Education />} />
                    <Route path="experience" element={<Experience />} />
                    <Route path="personal-info" element={<PersonalInfo />} />
                    <Route path="messages" element={<Messages />} />

                </Route>
            </Route>

            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;

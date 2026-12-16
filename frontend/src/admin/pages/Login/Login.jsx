import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {apiPost} from "../../../services/api.js";
import './Login.css';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            const data = await apiPost('login', {
                email,
                password,
            });

            localStorage.setItem('admin_token', data.token);
            localStorage.setItem('admin_user', JSON.stringify(data.user));

            navigate('/admin', { replace: true });

        } catch (error) {
            setError(
                error.errors?.email?.[0] ||
                error.message ||
                'Login failed.'
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-header">
                    <h1>Ali<span>.</span></h1>
                    <h2>Admin Login</h2>
                    <p>Sign in to manage your portfolio.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="login-form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="admin@example.com"
                            required
                        />
                    </div>

                    <div className="login-form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>

                </form>
                <div className="login-website-link">
                    <a href="/">
                        ← Back to Website
                    </a>
                </div>

                <div className="login-footer">
                    © 2026 Ali Portfolio
                </div>

            </div>
        </div>
    );
}

export default Login;

import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { login } from '../../services/api';

const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await login({ username, password });
            console.log('Response:', response.data);

            if (response.data.statusCode === 200) {
                console.log('Login successful:', response.data);
                const userToken = response.data.data.token;

                // Store token in localStorage
                localStorage.setItem('token', userToken);
                setToken(userToken);

                // Clear form
                setUsername('');
                setPassword('');
                setErrorMessage('');
            } else {
                setErrorMessage(response.data.message || 'Login failed!');
            }
        } catch (error: any) {
            console.error('Error logging in:', error.response?.data || error);
            setErrorMessage(error.response?.data?.message || 'An error occurred. Please try again.');
        }
    };

    useEffect(() => {
        const existingToken = localStorage.getItem('token');
        if (existingToken) {
            setToken(existingToken);
        }
    }, []);

    // Redirect if token is available
    if (token) {
        return <Navigate to='/home' />;
    }

    return (
        <div className="auth-canvas">
            <div className="odoo-card odoo-card--auth">
                <h1 className="odoo-card__title">Login</h1>
                {errorMessage && (
                    <div className="odoo-alert odoo-alert--danger" role="alert">
                        {errorMessage}
                    </div>
                )}
                <form className="odoo-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="odoo-input"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="odoo-input"
                    />
                    <button type="submit" className="odoo-btn odoo-btn--full">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;

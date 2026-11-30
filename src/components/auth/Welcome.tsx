import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="auth-canvas">
            <div className="odoo-card odoo-card--auth">
                <h1 className="odoo-card__title">Welcome to the App</h1>
                <p className="odoo-card__body">Please login or sign up to continue.</p>
                <div className="odoo-card__actions">
                    <button
                        type="button"
                        className="odoo-btn"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        className="odoo-btn odoo-btn--secondary"
                        onClick={() => navigate('/signup')}
                    >
                        Signup
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Welcome;

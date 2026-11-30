import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface TopNavbarProps {
    onToggleSidebar: () => void;
}

const TopNavbar: React.FC<TopNavbarProps> = ({ onToggleSidebar }) => {
    const navigate = useNavigate();
    const { setToken } = useAuth();

    const handleSignOut = () => {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/', { replace: true });
    };

    return (
        <header className="top-navbar">
            <button
                type="button"
                className="top-navbar__toggle"
                onClick={onToggleSidebar}
                aria-label="Toggle navigation menu"
            >
                <span className="top-navbar__toggle-bar" />
                <span className="top-navbar__toggle-bar" />
                <span className="top-navbar__toggle-bar" />
            </button>
            <div className="top-navbar__brand">vidi</div>
            <div className="top-navbar__actions">
                <button
                    type="button"
                    className="odoo-btn odoo-btn--navbar"
                    onClick={handleSignOut}
                >
                    Sign Out
                </button>
            </div>
        </header>
    );
};

export default TopNavbar;

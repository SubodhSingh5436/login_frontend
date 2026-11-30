import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
    return (
        <nav
            className={`sidebar${open ? ' sidebar--open' : ''}`}
            aria-label="Main navigation"
        >
            <ul className="sidebar__menu">
                <li>
                    <NavLink
                        to="/home"
                        className={({ isActive }) =>
                            `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
                        }
                        onClick={onClose}
                    >
                        Home
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Sidebar;

import React, { useState } from 'react';
import TopNavbar from './TopNavbar';
import Sidebar from './Sidebar';

interface AppShellProps {
    children: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-shell">
            <TopNavbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            {sidebarOpen && (
                <div
                    className="sidebar-backdrop"
                    aria-hidden="true"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            <main className="app-content">{children}</main>
        </div>
    );
};

export default AppShell;

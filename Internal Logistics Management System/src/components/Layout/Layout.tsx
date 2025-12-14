import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-secondary-50">
            <Sidebar />
            <Header />
            <main className="ml-64 p-8">
                <Outlet />
            </main>
        </div>
    );
};

import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Receipt,
    FileBarChart,
    LogOut,
    Truck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { clsx } from 'clsx';

export const Sidebar: React.FC = () => {
    const { logout } = useAuth();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Receipt, label: 'Transactions', path: '/transactions' },
        { icon: FileBarChart, label: 'Reports', path: '/reports' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-secondary-200 h-screen flex flex-col fixed left-0 top-0 z-30">
            <div className="p-6 flex items-center gap-3 border-b border-secondary-100">
                <div className="bg-primary-600 p-2 rounded-lg">
                    <Truck className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="font-bold text-secondary-900 text-lg leading-none">LogiFinance</h1>
                    <span className="text-xs text-secondary-500">Logistics Management</span>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary-50 text-primary-700'
                                    : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-secondary-100">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
};

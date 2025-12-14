import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserCircle } from 'lucide-react';

export const Header: React.FC = () => {
    const { user } = useAuth();

    return (
        <header className="h-16 bg-white border-b border-secondary-200 flex items-center justify-end px-8 ml-64">
            <div className="flex items-center gap-3">
                <div className="text-right">
                    <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
                    <p className="text-xs text-secondary-500 capitalize">{user?.role}</p>
                </div>
                <UserCircle className="w-8 h-8 text-secondary-400" />
            </div>
        </header>
    );
};

import React from 'react';
import { Card } from '../UI/Card';
import type { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface StatsCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    color: 'blue' | 'green' | 'red' | 'orange';
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        red: 'bg-red-50 text-red-600',
        orange: 'bg-orange-50 text-orange-600',
    };

    return (
        <Card>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-secondary-500">{title}</p>
                    <h3 className="text-2xl font-bold text-secondary-900 mt-1">{value}</h3>
                </div>
                <div className={clsx('p-3 rounded-lg', colors[color])}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </Card>
    );
};

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, children, noPadding, ...props }) => {
    return (
        <div
            className={cn(
                'bg-white rounded-xl border border-secondary-200 shadow-sm',
                !noPadding && 'p-6',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

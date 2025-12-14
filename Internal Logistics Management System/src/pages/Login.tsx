import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import { Truck } from 'lucide-react';

export const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [role, setRole] = useState<'admin' | 'staff'>('admin');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) {
            login(username, role);
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <div className="flex flex-col items-center mb-8">
                    <div className="bg-primary-600 p-3 rounded-xl mb-4">
                        <Truck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-secondary-900">Welcome Back</h1>
                    <p className="text-secondary-500">Sign in to Logistics Finance Dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Username"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-1">Role</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setRole('admin')}
                                className={`p-3 rounded-lg border text-sm font-medium transition-all ${role === 'admin'
                                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                                        : 'border-secondary-200 hover:border-secondary-300'
                                    }`}
                            >
                                Admin
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('staff')}
                                className={`p-3 rounded-lg border text-sm font-medium transition-all ${role === 'staff'
                                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                                        : 'border-secondary-200 hover:border-secondary-300'
                                    }`}
                            >
                                Staff
                            </button>
                        </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                        Sign In
                    </Button>
                </form>
            </div>
        </div>
    );
};

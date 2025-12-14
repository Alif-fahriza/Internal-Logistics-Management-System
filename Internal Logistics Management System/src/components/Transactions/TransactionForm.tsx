import React, { useState, useEffect } from 'react';
import type { Transaction, TransactionType, TransactionCategory } from '../../types';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';

interface TransactionFormProps {
    initialData?: Transaction;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const CATEGORIES: Record<TransactionType, TransactionCategory[]> = {
    income: ['service_revenue', 'other_income'],
    expense: ['delivery_operations', 'fuel', 'salaries', 'vehicle_maintenance', 'office_supplies', 'marketing', 'other_expense'],
};

export const TransactionForm: React.FC<TransactionFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [type, setType] = useState<TransactionType>(initialData?.type || 'income');
    const [formData, setFormData] = useState({
        date: initialData?.date || new Date().toISOString().split('T')[0],
        category: initialData?.category || '',
        amount: initialData?.amount || '',
        description: initialData?.description || '',
        paymentMethod: initialData?.paymentMethod || 'cash',
    });

    useEffect(() => {
        if (!initialData) {
            setFormData(prev => ({ ...prev, category: CATEGORIES[type][0] }));
        }
    }, [type, initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            type,
            amount: Number(formData.amount),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4 p-1 bg-secondary-100 rounded-lg w-fit">
                <button
                    type="button"
                    onClick={() => setType('income')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${type === 'income' ? 'bg-white text-primary-600 shadow-sm' : 'text-secondary-600 hover:text-secondary-900'
                        }`}
                >
                    Income
                </button>
                <button
                    type="button"
                    onClick={() => setType('expense')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${type === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-secondary-600 hover:text-secondary-900'
                        }`}
                >
                    Expense
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                />
                <Input
                    label="Amount"
                    type="number"
                    required
                    min="0"
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Category</label>
                <select
                    className="w-full rounded-lg border border-secondary-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                >
                    {CATEGORIES[type].map(cat => (
                        <option key={cat} value={cat}>
                            {cat.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Payment Method</label>
                <select
                    className="w-full rounded-lg border border-secondary-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={formData.paymentMethod}
                    onChange={e => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                >
                    <option value="cash">Cash</option>
                    <option value="transfer">Bank Transfer</option>
                    <option value="credit">Credit</option>
                </select>
            </div>

            <Input
                label="Description"
                required
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
            />

            <div className="flex justify-end gap-3 mt-6">
                <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Transaction</Button>
            </div>
        </form>
    );
};

import React from 'react';
import type { Transaction } from '../../types';
import { formatCurrency, formatDate } from '../../utils/format';
import { Edit2, Trash2 } from 'lucide-react';

interface TransactionTableProps {
    transactions: Transaction[];
    onEdit: (transaction: Transaction) => void;
    onDelete: (id: string) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions, onEdit, onDelete }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-secondary-500 uppercase bg-secondary-50 border-b border-secondary-200">
                    <tr>
                        <th className="px-6 py-3">Date</th>
                        <th className="px-6 py-3">Description</th>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3">Method</th>
                        <th className="px-6 py-3">Amount</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((t) => (
                        <tr key={t.id} className="bg-white border-b border-secondary-100 hover:bg-secondary-50">
                            <td className="px-6 py-4 font-medium text-secondary-900 whitespace-nowrap">
                                {formatDate(t.date)}
                            </td>
                            <td className="px-6 py-4 text-secondary-600">{t.description}</td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-100 text-secondary-800 capitalize">
                                    {t.category.replace('_', ' ')}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-secondary-600 capitalize">{t.paymentMethod}</td>
                            <td className={`px-6 py-4 font-medium ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <button
                                        onClick={() => onEdit(t)}
                                        className="p-1 text-secondary-400 hover:text-primary-600 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => onDelete(t.id)}
                                        className="p-1 text-secondary-400 hover:text-red-600 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

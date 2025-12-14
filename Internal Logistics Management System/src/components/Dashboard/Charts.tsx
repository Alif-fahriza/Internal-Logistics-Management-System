import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import { Card } from '../UI/Card';
import type { Transaction } from '../../types';
import { formatCurrency } from '../../utils/format';

interface ChartsProps {
    transactions: Transaction[];
}

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export const Charts: React.FC<ChartsProps> = ({ transactions }) => {
    // Prepare data for Line Chart (Monthly Cash Flow)
    const monthlyData = transactions.reduce((acc: any[], curr) => {
        const date = new Date(curr.date);
        const monthYear = date.toLocaleString('default', { month: 'short', year: '2-digit' }); // e.g., "Jan 24"
        const sortKey = date.toISOString().slice(0, 7); // "2024-01" for sorting

        const existing = acc.find(item => item.sortKey === sortKey);

        if (existing) {
            if (curr.type === 'income') existing.income += curr.amount;
            else existing.expense += curr.amount;
        } else {
            acc.push({
                name: monthYear,
                sortKey: sortKey,
                income: curr.type === 'income' ? curr.amount : 0,
                expense: curr.type === 'expense' ? curr.amount : 0,
            });
        }
        return acc;
    }, []).sort((a, b) => a.sortKey.localeCompare(b.sortKey));

    // Prepare data for Pie Chart (Expense by Category)
    const expenseData = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc: any[], curr) => {
            const existing = acc.find(item => item.name === curr.category.replace('_', ' '));
            if (existing) {
                existing.value += curr.amount;
            } else {
                acc.push({ name: curr.category.replace('_', ' '), value: curr.amount });
            }
            return acc;
        }, []);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="col-span-1 lg:col-span-2">
                <h3 className="text-lg font-semibold text-secondary-900 mb-6">Cash Flow Overview</h3>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `Rp${value / 1000000}M`} />
                            <Tooltip
                                formatter={(value: number) => formatCurrency(value)}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="income" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Income" />
                            <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Expenses" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-secondary-900 mb-6">Income vs Expenses</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `Rp${value / 1000000}M`} />
                            <Tooltip
                                formatter={(value: number) => formatCurrency(value)}
                                cursor={{ fill: '#f1f5f9' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Income" />
                            <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-secondary-900 mb-6">Expense Distribution</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={expenseData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {expenseData.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => formatCurrency(value)} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
};

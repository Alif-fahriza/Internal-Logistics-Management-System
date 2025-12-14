import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Transaction, FinanceSummary, TransactionType } from '../types';

interface FinanceContextType {
    transactions: Transaction[];
    summary: FinanceSummary;
    addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
    updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
    deleteTransaction: (id: string) => void;
    getTransactionsByType: (type: TransactionType) => Transaction[];
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const STORAGE_KEY = 'logistics_transactions';

// Mock Data for Demo
// Helper to generate random data
const generateMockData = (): Transaction[] => {
    const transactions: Transaction[] = [];
    const categories: Record<TransactionType, string[]> = {
        income: ['service_revenue', 'other_income'],
        expense: ['delivery_operations', 'fuel', 'salaries', 'vehicle_maintenance', 'office_supplies', 'marketing', 'other_expense']
    };

    const startDate = new Date('2023-01-01');
    const endDate = new Date('2025-12-31');

    for (let d = new Date(startDate); d <= endDate; d.setMonth(d.getMonth() + 1)) {
        // Generate 1-3 Income transactions per month
        const incomeCount = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < incomeCount; i++) {
            transactions.push({
                id: Math.random().toString(36).substr(2, 9),
                date: new Date(d.getFullYear(), d.getMonth(), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
                type: 'income',
                category: 'service_revenue' as any,
                amount: Math.floor(Math.random() * 50000000) + 10000000, // 10M - 60M
                description: `Service Revenue - Client ${Math.floor(Math.random() * 100)}`,
                paymentMethod: 'transfer',
                createdBy: 'admin',
                createdAt: new Date().toISOString(),
            });
        }

        // Generate 3-6 Expense transactions per month
        const expenseCount = Math.floor(Math.random() * 4) + 3;
        for (let i = 0; i < expenseCount; i++) {
            const category = categories.expense[Math.floor(Math.random() * categories.expense.length)];
            transactions.push({
                id: Math.random().toString(36).substr(2, 9),
                date: new Date(d.getFullYear(), d.getMonth(), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
                type: 'expense',
                category: category as any,
                amount: Math.floor(Math.random() * 5000000) + 500000, // 500k - 5.5M
                description: `${category.replace('_', ' ')} expense`,
                paymentMethod: Math.random() > 0.5 ? 'transfer' : 'cash',
                createdBy: 'admin',
                createdAt: new Date().toISOString(),
            });
        }
    }
    return transactions;
};

const MOCK_DATA = generateMockData();

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            // Auto-migrate: If data is old mock data (small count), replace with new generator
            if (parsed.length <= 3) {
                setTransactions(MOCK_DATA);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DATA));
            } else {
                setTransactions(parsed);
            }
        } else {
            // Initialize with mock data if empty
            setTransactions(MOCK_DATA);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DATA));
        }
    }, []);

    useEffect(() => {
        if (transactions.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
        }
    }, [transactions]);

    const addTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
        const newTransaction: Transaction = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
        };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    const updateTransaction = (id: string, data: Partial<Transaction>) => {
        setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    };

    const deleteTransaction = (id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const getTransactionsByType = (type: TransactionType) => {
        return transactions.filter(t => t.type === type);
    };

    const summary: FinanceSummary = transactions.reduce(
        (acc, curr) => {
            if (curr.type === 'income') {
                acc.totalIncome += curr.amount;
                acc.netBalance += curr.amount;
            } else {
                acc.totalExpenses += curr.amount;
                acc.netBalance -= curr.amount;
            }
            return acc;
        },
        { totalIncome: 0, totalExpenses: 0, netBalance: 0 }
    );

    return (
        <FinanceContext.Provider value={{
            transactions,
            summary,
            addTransaction,
            updateTransaction,
            deleteTransaction,
            getTransactionsByType
        }}>
            {children}
        </FinanceContext.Provider>
    );
};

export const useFinance = () => {
    const context = useContext(FinanceContext);
    if (context === undefined) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
};

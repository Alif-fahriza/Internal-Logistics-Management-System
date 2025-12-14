export type UserRole = 'admin' | 'staff';

export interface User {
    id: string;
    username: string;
    role: UserRole;
    name: string;
}

export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
    | 'delivery_operations'
    | 'fuel'
    | 'salaries'
    | 'vehicle_maintenance'
    | 'office_supplies'
    | 'marketing'
    | 'other_expense'
    | 'service_revenue'
    | 'other_income';

export interface Transaction {
    id: string;
    date: string;
    type: TransactionType;
    category: TransactionCategory;
    amount: number;
    description: string;
    paymentMethod: 'cash' | 'transfer' | 'credit';
    createdBy: string; // user id
    createdAt: string;
}

export interface FinanceSummary {
    totalIncome: number;
    totalExpenses: number;
    netBalance: number;
}

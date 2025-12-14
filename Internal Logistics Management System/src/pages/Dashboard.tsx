import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { StatsCard } from '../components/Dashboard/StatsCard';
import { Charts } from '../components/Dashboard/Charts';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export const Dashboard: React.FC = () => {
    const { summary, transactions } = useFinance();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-secondary-900">Financial Overview</h1>
                <p className="text-secondary-500">Track your logistics company's financial health</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="Total Income"
                    value={formatCurrency(summary.totalIncome)}
                    icon={TrendingUp}
                    color="green"
                />
                <StatsCard
                    title="Total Expenses"
                    value={formatCurrency(summary.totalExpenses)}
                    icon={TrendingDown}
                    color="red"
                />
                <StatsCard
                    title="Net Balance"
                    value={formatCurrency(summary.netBalance)}
                    icon={Wallet}
                    color="blue"
                />
            </div>

            <Charts transactions={transactions} />
        </div>
    );
};

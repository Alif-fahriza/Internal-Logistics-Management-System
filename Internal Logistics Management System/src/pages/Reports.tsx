import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Button } from '../components/UI/Button';
import { Card } from '../components/UI/Card';
import { FileDown, FileSpreadsheet } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { formatCurrency, formatDate } from '../utils/format';

export const Reports: React.FC = () => {
    const { transactions, summary } = useFinance();

    const exportPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.text('Logistics Finance Report', 14, 22);
        doc.setFontSize(11);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

        // Summary
        doc.text('Financial Summary', 14, 45);
        autoTable(doc, {
            startY: 50,
            head: [['Total Income', 'Total Expenses', 'Net Balance']],
            body: [[
                formatCurrency(summary.totalIncome),
                formatCurrency(summary.totalExpenses),
                formatCurrency(summary.netBalance)
            ]],
        });

        // Transactions
        // Cast doc to any to access lastAutoTable which is added by the plugin
        const finalY = (doc as any).lastAutoTable.finalY;
        doc.text('Transaction History', 14, finalY + 15);

        autoTable(doc, {
            startY: finalY + 20,
            head: [['Date', 'Type', 'Category', 'Description', 'Amount']],
            body: transactions.map(t => [
                formatDate(t.date),
                t.type,
                t.category.replace('_', ' '),
                t.description,
                formatCurrency(t.amount)
            ]),
        });

        doc.save('finance-report.pdf');
    };

    const exportExcel = () => {
        const wb = XLSX.utils.book_new();

        // Summary Sheet
        const summaryData = [
            ['Financial Summary'],
            ['Generated On', new Date().toLocaleDateString()],
            [''],
            ['Total Income', summary.totalIncome],
            ['Total Expenses', summary.totalExpenses],
            ['Net Balance', summary.netBalance],
        ];
        const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

        // Transactions Sheet
        const transactionData = transactions.map(t => ({
            Date: formatDate(t.date),
            Type: t.type,
            Category: t.category.replace('_', ' '),
            Description: t.description,
            Amount: t.amount,
            PaymentMethod: t.paymentMethod,
        }));
        const wsTransactions = XLSX.utils.json_to_sheet(transactionData);
        XLSX.utils.book_append_sheet(wb, wsTransactions, 'Transactions');

        XLSX.writeFile(wb, 'finance-report.xlsx');
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-secondary-900">Financial Reports</h1>
                <p className="text-secondary-500">Export your financial data</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="flex flex-col items-center text-center p-8">
                    <div className="bg-red-50 p-4 rounded-full mb-4">
                        <FileDown className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-2">PDF Report</h3>
                    <p className="text-secondary-500 mb-6">
                        Download a detailed PDF report including financial summary and transaction history.
                    </p>
                    <Button onClick={exportPDF} className="w-full sm:w-auto">
                        Download PDF
                    </Button>
                </Card>

                <Card className="flex flex-col items-center text-center p-8">
                    <div className="bg-green-50 p-4 rounded-full mb-4">
                        <FileSpreadsheet className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-2">Excel Export</h3>
                    <p className="text-secondary-500 mb-6">
                        Export raw data to Excel for further analysis and external processing.
                    </p>
                    <Button onClick={exportExcel} variant="secondary" className="w-full sm:w-auto">
                        Download Excel
                    </Button>
                </Card>
            </div>
        </div>
    );
};

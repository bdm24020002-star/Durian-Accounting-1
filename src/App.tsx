import { useState } from "react";
import { Header } from "./components/dashboard/Header";
import { Dashboard } from "./components/dashboard/Dashboard";
import { AuditAssistant } from "./components/audit/AuditAssistant";
import { FinancialReports } from "./components/reports/FinancialReports";
import { RevenueManagement } from "./components/revenue/RevenueManagement";
import { ExpenseManagement } from "./components/expenses/ExpenseManagement";
import { CashFlowPrediction } from "./components/cashflow/CashFlowPrediction";
import { ClientManagement } from "./components/clients/ClientManagement";
import { InvoiceTable } from "./components/dashboard/InvoiceTable";

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'reports':
        return <FinancialReports />;
      case 'revenue':
        return <RevenueManagement />;
      case 'expenses':
        return <ExpenseManagement />;
      case 'cashflow':
        return <CashFlowPrediction />;
      case 'invoices':
        return (
          <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
            <main className="px-6 py-8">
              <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                  <h1 className="text-2xl font-semibold text-gray-900 mb-2">Invoice Management</h1>
                  <p className="text-gray-600">Create, send, and track your invoices</p>
                </div>
                <InvoiceTable />
              </div>
            </main>
          </div>
        );
      case 'clients':
        return <ClientManagement />;
      case 'audit':
        return <AuditAssistant />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderCurrentPage()}
    </div>
  );
}
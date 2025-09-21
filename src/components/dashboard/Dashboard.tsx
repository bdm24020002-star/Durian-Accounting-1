import { SummaryCards } from "./SummaryCards";
import { InvoiceTable } from "./InvoiceTable";

export function Dashboard() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Durian Furniture Dashboard</h1>
            <p className="text-gray-600">AI-powered financial management for premium furniture business</p>
          </div>
          
          <SummaryCards />
          <InvoiceTable />
        </div>
      </main>
    </div>
  );
}
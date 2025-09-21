import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, Download, Printer } from "lucide-react";

interface CashFlowStatementProps {
  onBack: () => void;
}

export function CashFlowStatement({ onBack }: CashFlowStatementProps) {
  const reportData = {
    period: "Year Ended December 31, 2024",
    operatingActivities: {
      netIncome: 1115000,
      depreciation: 48000,
      accountsReceivableChange: -25400,
      inventoryChange: -45600,
      accountsPayableChange: 15200,
      accrualsChange: 8500,
      total: 1115700
    },
    investingActivities: {
      equipmentPurchase: -125000,
      buildingImprovements: -85000,
      total: -210000
    },
    financingActivities: {
      debtRepayment: -75000,
      ownerWithdrawals: -150000,
      total: -225000
    }
  };

  const netCashFlow = reportData.operatingActivities.total + reportData.investingActivities.total + reportData.financingActivities.total;
  const beginningCash = 485750 - netCashFlow; // Calculate backward from ending cash
  const endingCash = beginningCash + netCashFlow;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Reports</span>
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Card className="bg-white shadow-sm border-0 rounded-lg">
            <CardHeader className="text-center border-b">
              <div className="space-y-2">
                <CardTitle className="text-2xl">Durian Furniture</CardTitle>
                <h3 className="text-xl font-semibold">Statement of Cash Flows</h3>
                <p className="text-gray-600">{reportData.period}</p>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {/* Operating Activities */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Cash Flows from Operating Activities</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Net Income</span>
                    <span className="text-gray-900">${reportData.operatingActivities.netIncome.toLocaleString()}</span>
                  </div>
                  <div className="mt-4 mb-2">
                    <span className="text-gray-800 font-medium">Adjustments to reconcile net income:</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span className="text-gray-700">Depreciation</span>
                    <span className="text-gray-900">${reportData.operatingActivities.depreciation.toLocaleString()}</span>
                  </div>
                  <div className="mt-4 mb-2">
                    <span className="text-gray-800 font-medium">Changes in operating assets and liabilities:</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span className="text-gray-700">Accounts Receivable</span>
                    <span className="text-gray-900">(${Math.abs(reportData.operatingActivities.accountsReceivableChange).toLocaleString()})</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span className="text-gray-700">Inventory</span>
                    <span className="text-gray-900">(${Math.abs(reportData.operatingActivities.inventoryChange).toLocaleString()})</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span className="text-gray-700">Accounts Payable</span>
                    <span className="text-gray-900">${reportData.operatingActivities.accountsPayableChange.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between ml-4">
                    <span className="text-gray-700">Accrued Expenses</span>
                    <span className="text-gray-900">${reportData.operatingActivities.accrualsChange.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-4">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Net Cash from Operating Activities</span>
                      <span className="text-gray-900">${reportData.operatingActivities.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Investing Activities */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Cash Flows from Investing Activities</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Purchase of Equipment</span>
                    <span className="text-gray-900">(${Math.abs(reportData.investingActivities.equipmentPurchase).toLocaleString()})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Building Improvements</span>
                    <span className="text-gray-900">(${Math.abs(reportData.investingActivities.buildingImprovements).toLocaleString()})</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Net Cash used in Investing Activities</span>
                      <span className="text-gray-900">(${Math.abs(reportData.investingActivities.total).toLocaleString()})</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financing Activities */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Cash Flows from Financing Activities</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Repayment of Long-term Debt</span>
                    <span className="text-gray-900">(${Math.abs(reportData.financingActivities.debtRepayment).toLocaleString()})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Owner Withdrawals</span>
                    <span className="text-gray-900">(${Math.abs(reportData.financingActivities.ownerWithdrawals).toLocaleString()})</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Net Cash used in Financing Activities</span>
                      <span className="text-gray-900">(${Math.abs(reportData.financingActivities.total).toLocaleString()})</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Change in Cash */}
              <div className="mb-8 p-4 bg-blue-50 rounded-lg">
                <div className="space-y-2">
                  <div className="flex justify-between font-semibold">
                    <span className="text-gray-900">Net Increase in Cash and Cash Equivalents</span>
                    <span className="text-gray-900">${netCashFlow.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Cash and Cash Equivalents, Beginning of Year</span>
                    <span className="text-gray-900">${beginningCash.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span className="text-gray-900">Cash and Cash Equivalents, End of Year</span>
                      <span className="text-gray-900">${endingCash.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Insights */}
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">AI Cash Flow Analysis</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>• <strong>Strong Operating Cash Flow:</strong> ${reportData.operatingActivities.total.toLocaleString()} demonstrates excellent cash generation from core business</p>
                  <p>• <strong>Strategic Investments:</strong> ${Math.abs(reportData.investingActivities.total).toLocaleString()} invested in growth shows commitment to expansion</p>
                  <p>• <strong>Conservative Financing:</strong> Debt reduction of ${Math.abs(reportData.financingActivities.debtRepayment).toLocaleString()} strengthens balance sheet</p>
                  <p>• <strong>Healthy Cash Position:</strong> Ending cash of ${endingCash.toLocaleString()} provides excellent liquidity buffer</p>
                  <p>• <strong>Working Capital Efficiency:</strong> Inventory and receivables growth in line with business expansion</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
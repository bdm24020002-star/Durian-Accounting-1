import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, Download, Printer } from "lucide-react";

interface BalanceSheetProps {
  onBack: () => void;
}

export function BalanceSheet({ onBack }: BalanceSheetProps) {
  const reportData = {
    asOfDate: "December 31, 2024",
    assets: {
      current: {
        cash: 485750,
        accountsReceivable: 125400,
        inventory: 385600,
        prepaidExpenses: 45000,
        total: 1041750
      },
      fixed: {
        equipment: 485000,
        accumulatedDepreciation: -95000,
        buildings: 750000,
        land: 350000,
        total: 1490000
      }
    },
    liabilities: {
      current: {
        accountsPayable: 85200,
        accruals: 42500,
        shortTermDebt: 125000,
        total: 252700
      },
      longTerm: {
        longTermDebt: 485000,
        total: 485000
      }
    },
    equity: {
      retainedEarnings: 1685050,
      currentYearEarnings: 1115000,
      total: 1794050
    }
  };

  const totalAssets = reportData.assets.current.total + reportData.assets.fixed.total;
  const totalLiabilities = reportData.liabilities.current.total + reportData.liabilities.longTerm.total;
  const totalLiabilitiesAndEquity = totalLiabilities + reportData.equity.total;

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
                <h3 className="text-xl font-semibold">Balance Sheet</h3>
                <p className="text-gray-600">As of {reportData.asOfDate}</p>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {/* Assets Section */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">ASSETS</h4>
                
                {/* Current Assets */}
                <div className="mb-6">
                  <h5 className="font-medium text-base mb-3 text-gray-800">Current Assets</h5>
                  <div className="space-y-2 ml-4">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Cash and Cash Equivalents</span>
                      <span className="text-gray-900">${reportData.assets.current.cash.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Accounts Receivable</span>
                      <span className="text-gray-900">${reportData.assets.current.accountsReceivable.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Inventory</span>
                      <span className="text-gray-900">${reportData.assets.current.inventory.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Prepaid Expenses</span>
                      <span className="text-gray-900">${reportData.assets.current.prepaidExpenses.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-medium">
                        <span className="text-gray-800">Total Current Assets</span>
                        <span className="text-gray-900">${reportData.assets.current.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fixed Assets */}
                <div className="mb-6">
                  <h5 className="font-medium text-base mb-3 text-gray-800">Fixed Assets</h5>
                  <div className="space-y-2 ml-4">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Equipment</span>
                      <span className="text-gray-900">${reportData.assets.fixed.equipment.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Less: Accumulated Depreciation</span>
                      <span className="text-gray-900">(${Math.abs(reportData.assets.fixed.accumulatedDepreciation).toLocaleString()})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Buildings</span>
                      <span className="text-gray-900">${reportData.assets.fixed.buildings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Land</span>
                      <span className="text-gray-900">${reportData.assets.fixed.land.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-medium">
                        <span className="text-gray-800">Total Fixed Assets</span>
                        <span className="text-gray-900">${reportData.assets.fixed.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 pt-2">
                  <div className="flex justify-between font-semibold text-lg">
                    <span className="text-gray-900">TOTAL ASSETS</span>
                    <span className="text-gray-900">${totalAssets.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Liabilities and Equity Section */}
              <div>
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">LIABILITIES AND EQUITY</h4>
                
                {/* Current Liabilities */}
                <div className="mb-6">
                  <h5 className="font-medium text-base mb-3 text-gray-800">Current Liabilities</h5>
                  <div className="space-y-2 ml-4">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Accounts Payable</span>
                      <span className="text-gray-900">${reportData.liabilities.current.accountsPayable.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Accrued Expenses</span>
                      <span className="text-gray-900">${reportData.liabilities.current.accruals.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Short-term Debt</span>
                      <span className="text-gray-900">${reportData.liabilities.current.shortTermDebt.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-medium">
                        <span className="text-gray-800">Total Current Liabilities</span>
                        <span className="text-gray-900">${reportData.liabilities.current.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Long-term Liabilities */}
                <div className="mb-6">
                  <h5 className="font-medium text-base mb-3 text-gray-800">Long-term Liabilities</h5>
                  <div className="space-y-2 ml-4">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Long-term Debt</span>
                      <span className="text-gray-900">${reportData.liabilities.longTerm.longTermDebt.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-medium">
                        <span className="text-gray-800">Total Long-term Liabilities</span>
                        <span className="text-gray-900">${reportData.liabilities.longTerm.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-2 mb-6">
                  <div className="flex justify-between font-medium">
                    <span className="text-gray-800">TOTAL LIABILITIES</span>
                    <span className="text-gray-900">${totalLiabilities.toLocaleString()}</span>
                  </div>
                </div>

                {/* Equity */}
                <div className="mb-6">
                  <h5 className="font-medium text-base mb-3 text-gray-800">Owner's Equity</h5>
                  <div className="space-y-2 ml-4">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Retained Earnings</span>
                      <span className="text-gray-900">${reportData.equity.retainedEarnings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Current Year Earnings</span>
                      <span className="text-gray-900">${reportData.equity.currentYearEarnings.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-medium">
                        <span className="text-gray-800">Total Owner's Equity</span>
                        <span className="text-gray-900">${reportData.equity.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 pt-2">
                  <div className="flex justify-between font-semibold text-lg">
                    <span className="text-gray-900">TOTAL LIABILITIES AND EQUITY</span>
                    <span className="text-gray-900">${totalLiabilitiesAndEquity.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* AI Insights */}
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">AI Financial Analysis</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>• <strong>Strong Liquidity:</strong> Current ratio of {(reportData.assets.current.total / reportData.liabilities.current.total).toFixed(2)} indicates excellent short-term financial health</p>
                  <p>• <strong>Asset Composition:</strong> {((reportData.assets.current.inventory / totalAssets) * 100).toFixed(1)}% of assets in inventory suggests efficient inventory management</p>
                  <p>• <strong>Debt Management:</strong> Debt-to-equity ratio of {(totalLiabilities / reportData.equity.total).toFixed(2)} shows conservative leverage</p>
                  <p>• <strong>Growth Position:</strong> Strong equity base supports future expansion opportunities</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
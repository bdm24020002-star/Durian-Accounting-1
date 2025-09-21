import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, Download, Printer } from "lucide-react";

interface ProfitLossStatementProps {
  onBack: () => void;
}

export function ProfitLossStatement({ onBack }: ProfitLossStatementProps) {
  const reportData = {
    period: "January 1 - December 31, 2024",
    revenue: {
      furnitureSales: 2850000,
      customDesign: 680000,
      installation: 240000,
      maintenance: 95000,
      total: 3865000
    },
    costOfGoodsSold: {
      rawMaterials: 1020000,
      directLabor: 485000,
      manufacturing: 285000,
      total: 1790000
    },
    operatingExpenses: {
      salaries: 420000,
      rent: 180000,
      utilities: 48000,
      marketing: 125000,
      insurance: 35000,
      transportation: 85000,
      other: 67000,
      total: 960000
    }
  };

  const grossProfit = reportData.revenue.total - reportData.costOfGoodsSold.total;
  const netIncome = grossProfit - reportData.operatingExpenses.total;
  const grossMargin = (grossProfit / reportData.revenue.total) * 100;
  const netMargin = (netIncome / reportData.revenue.total) * 100;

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
                <h3 className="text-xl font-semibold">Profit & Loss Statement</h3>
                <p className="text-gray-600">{reportData.period}</p>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {/* Revenue Section */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900">Revenue</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Furniture Sales</span>
                    <span className="text-gray-900">${reportData.revenue.furnitureSales.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Custom Design Services</span>
                    <span className="text-gray-900">${reportData.revenue.customDesign.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Installation Services</span>
                    <span className="text-gray-900">${reportData.revenue.installation.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Maintenance & Repairs</span>
                    <span className="text-gray-900">${reportData.revenue.maintenance.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total Revenue</span>
                      <span className="text-gray-900">${reportData.revenue.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cost of Goods Sold */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900">Cost of Goods Sold</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Raw Materials</span>
                    <span className="text-gray-900">${reportData.costOfGoodsSold.rawMaterials.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Direct Labor</span>
                    <span className="text-gray-900">${reportData.costOfGoodsSold.directLabor.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Manufacturing Overhead</span>
                    <span className="text-gray-900">${reportData.costOfGoodsSold.manufacturing.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total COGS</span>
                      <span className="text-gray-900">${reportData.costOfGoodsSold.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gross Profit */}
              <div className="mb-8 p-4 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg text-gray-900">Gross Profit</span>
                  <div className="text-right">
                    <div className="font-semibold text-lg text-gray-900">${grossProfit.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{grossMargin.toFixed(1)}% margin</div>
                  </div>
                </div>
              </div>

              {/* Operating Expenses */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900">Operating Expenses</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Salaries & Benefits</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.salaries.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Rent & Facilities</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.rent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Marketing & Advertising</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.marketing.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Transportation & Delivery</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.transportation.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Utilities</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.utilities.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Insurance</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.insurance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Other Operating Expenses</span>
                    <span className="text-gray-900">${reportData.operatingExpenses.other.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total Operating Expenses</span>
                      <span className="text-gray-900">${reportData.operatingExpenses.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Income */}
              <div className="p-6 bg-blue-50 rounded-lg border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-xl text-gray-900">Net Income</span>
                  <div className="text-right">
                    <div className="font-semibold text-xl text-gray-900">${netIncome.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{netMargin.toFixed(1)}% of revenue</div>
                  </div>
                </div>
              </div>

              {/* AI Insights */}
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">AI Financial Analysis</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>• <strong>Strong Performance:</strong> Net margin of {netMargin.toFixed(1)}% exceeds industry average of 8-12%</p>
                  <p>• <strong>Cost Efficiency:</strong> COGS at {((reportData.costOfGoodsSold.total / reportData.revenue.total) * 100).toFixed(1)}% indicates efficient manufacturing</p>
                  <p>• <strong>Growth Opportunity:</strong> Custom design services show highest margin potential</p>
                  <p>• <strong>Recommendation:</strong> Consider expanding installation services to capture additional revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
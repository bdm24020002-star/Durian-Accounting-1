import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Download, Printer, AlertCircle } from "lucide-react";

interface TaxSummaryProps {
  onBack: () => void;
}

export function TaxSummary({ onBack }: TaxSummaryProps) {
  const reportData = {
    taxYear: "2024",
    income: {
      businessIncome: 1115000,
      interestIncome: 2400,
      totalIncome: 1117400
    },
    deductions: {
      businessExpenses: 960000,
      depreciation: 48000,
      interestExpense: 28500,
      professionalFees: 12000,
      insurance: 35000,
      totalDeductions: 1083500
    },
    taxableIncome: 33900,
    estimatedTax: {
      federal: 5085,
      state: 1695,
      selfEmployment: 4786,
      total: 11566
    },
    quarterlyPayments: {
      q1: 3000,
      q2: 3000,
      q3: 3000,
      q4: 3000,
      total: 12000
    }
  };

  const taxRefund = reportData.quarterlyPayments.total - reportData.estimatedTax.total;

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
                <h3 className="text-xl font-semibold">Tax Summary Report</h3>
                <p className="text-gray-600">Tax Year {reportData.taxYear}</p>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {/* Income Section */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Income</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Business Income</span>
                    <span className="text-gray-900">${reportData.income.businessIncome.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Interest Income</span>
                    <span className="text-gray-900">${reportData.income.interestIncome.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total Income</span>
                      <span className="text-gray-900">${reportData.income.totalIncome.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Deductions Section */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Business Deductions</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Operating Expenses</span>
                    <span className="text-gray-900">${reportData.deductions.businessExpenses.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Depreciation</span>
                    <span className="text-gray-900">${reportData.deductions.depreciation.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Interest Expense</span>
                    <span className="text-gray-900">${reportData.deductions.interestExpense.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Professional Fees</span>
                    <span className="text-gray-900">${reportData.deductions.professionalFees.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Insurance</span>
                    <span className="text-gray-900">${reportData.deductions.insurance.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total Deductions</span>
                      <span className="text-gray-900">${reportData.deductions.totalDeductions.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Taxable Income */}
              <div className="mb-8 p-4 bg-yellow-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg text-gray-900">Taxable Income</span>
                  <span className="font-semibold text-lg text-gray-900">${reportData.taxableIncome.toLocaleString()}</span>
                </div>
              </div>

              {/* Tax Calculation */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Estimated Tax Liability</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Federal Income Tax (15%)</span>
                    <span className="text-gray-900">${reportData.estimatedTax.federal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">State Income Tax (5%)</span>
                    <span className="text-gray-900">${reportData.estimatedTax.state.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Self-Employment Tax (14.13%)</span>
                    <span className="text-gray-900">${reportData.estimatedTax.selfEmployment.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total Estimated Tax</span>
                      <span className="text-gray-900">${reportData.estimatedTax.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payments Made */}
              <div className="mb-8">
                <h4 className="font-semibold text-lg mb-4 text-gray-900 border-b pb-2">Quarterly Tax Payments</h4>
                <div className="space-y-2 ml-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Q1 2024 Payment</span>
                    <span className="text-gray-900">${reportData.quarterlyPayments.q1.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Q2 2024 Payment</span>
                    <span className="text-gray-900">${reportData.quarterlyPayments.q2.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Q3 2024 Payment</span>
                    <span className="text-gray-900">${reportData.quarterlyPayments.q3.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Q4 2024 Payment</span>
                    <span className="text-gray-900">${reportData.quarterlyPayments.q4.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-900">Total Payments Made</span>
                      <span className="text-gray-900">${reportData.quarterlyPayments.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tax Status */}
              <div className="mb-8 p-6 bg-green-50 rounded-lg border-l-4" style={{ borderLeftColor: '#22C55E' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-lg text-gray-900">Tax Status</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Refund Due</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-xl text-gray-900">${taxRefund.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Expected refund</div>
                  </div>
                </div>
              </div>

              {/* Tax Planning Recommendations */}
              <div className="p-6 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5" style={{ color: '#4F46E5' }} />
                  <span>AI Tax Planning Recommendations</span>
                </h4>
                <div className="space-y-3">
                  <div className="p-3 bg-white rounded border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
                    <h5 className="font-medium text-gray-900">Equipment Purchase Timing</h5>
                    <p className="text-sm text-gray-700">Consider Section 179 deduction for equipment purchases. Up to $1.16M can be deducted in the year of purchase.</p>
                  </div>
                  <div className="p-3 bg-white rounded border-l-4" style={{ borderLeftColor: '#22C55E' }}>
                    <h5 className="font-medium text-gray-900">Retirement Contributions</h5>
                    <p className="text-sm text-gray-700">Maximize SEP-IRA contributions (up to 25% of income or $69,000). Potential tax savings: $17,250.</p>
                  </div>
                  <div className="p-3 bg-white rounded border-l-4 border-l-yellow-400">
                    <h5 className="font-medium text-gray-900">Business Vehicle Deduction</h5>
                    <p className="text-sm text-gray-700">Track mileage for delivery vehicles. Standard mileage rate: $0.67/mile for 2024.</p>
                  </div>
                  <div className="p-3 bg-white rounded border-l-4 border-l-indigo-400">
                    <h5 className="font-medium text-gray-900">Quarterly Payment Adjustment</h5>
                    <p className="text-sm text-gray-700">For 2025, consider reducing quarterly payments to $2,900 based on current income trends.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
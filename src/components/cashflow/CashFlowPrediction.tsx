import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { TrendingUp, TrendingDown, AlertTriangle, Brain, Calendar } from "lucide-react";

const cashFlowData = [
  { year: '2020', actual: 3420000, predicted: 3400000 },
  { year: '2021', actual: 3890000, predicted: 3850000 },
  { year: '2022', actual: 4250000, predicted: 4200000 },
  { year: '2023', actual: 4680000, predicted: 4650000 },
  { year: '2024', actual: null, predicted: 5120000 },
  { year: '2025', actual: null, predicted: 5580000 },
];

const monthlyBreakdown = [
  { category: 'Revenue', amount: 285000, change: 15 },
  { category: 'Raw Materials', amount: -85000, change: -5 },
  { category: 'Labor Costs', amount: -65000, change: 2 },
  { category: 'Operating Expenses', amount: -42000, change: -3 },
  { category: 'Net Cash Flow', amount: 93000, change: 18 },
];

export function CashFlowPrediction() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Cash Flow Predictions</h1>
            <p className="text-gray-600 mb-6">
              AI-powered cash flow forecasting and trend analysis
            </p>
            
            <Button 
              className="text-white hover:opacity-90 flex items-center space-x-2"
              style={{ backgroundColor: '#4F46E5' }}
            >
              <Brain className="h-4 w-4" />
              <span>Generate New Forecast</span>
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Current Balance</p>
                    <p className="text-2xl font-semibold text-gray-900">$485,750</p>
                  </div>
                  <div className="p-3 rounded-full bg-green-100">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">30-Day Forecast</p>
                    <p className="text-2xl font-semibold text-gray-900">$520,200</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-100">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Burn Rate</p>
                    <p className="text-2xl font-semibold text-gray-900">$32,500/mo</p>
                  </div>
                  <div className="p-3 rounded-full bg-yellow-100">
                    <TrendingDown className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Runway</p>
                    <p className="text-2xl font-semibold text-gray-900">14.9 mos</p>
                  </div>
                  <div className="p-3 rounded-full bg-indigo-100">
                    <AlertTriangle className="h-6 w-6 text-indigo-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cash Flow Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardHeader>
                <CardTitle>Cash Flow Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis 
                      tickFormatter={(value) => `RM ${(value / 1000000).toFixed(1)}M`}
                    />
                    <Tooltip 
                      formatter={(value: number, name: string) => [
                        `RM ${value.toLocaleString()}`, 
                        name
                      ]}
                      labelFormatter={(label) => `Year: ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="#22C55E" 
                      strokeWidth={2}
                      name="Actual"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#4F46E5" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Predicted"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardHeader>
                <CardTitle>Monthly Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyBreakdown.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                      <span className="text-gray-700">{item.category}</span>
                      <div className="text-right">
                        <div className={`font-semibold ${item.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                          ${Math.abs(item.amount).toLocaleString()}
                        </div>
                        {item.change !== 0 && (
                          <div className="flex items-center space-x-1">
                            {item.change > 0 ? (
                              <TrendingUp className="h-3 w-3 text-green-500" />
                            ) : (
                              <TrendingDown className="h-3 w-3 text-red-500" />
                            )}
                            <span className={`text-xs ${item.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {Math.abs(item.change)}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Insights */}
          <Card className="bg-white shadow-sm border-0 rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" style={{ color: '#4F46E5' }} />
                <span>AI Cash Flow Insights</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border-l-4" style={{ borderLeftColor: '#22C55E' }}>
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Opportunity</Badge>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Seasonal Revenue Peak</h4>
                    <p className="text-gray-700 text-sm">
                      Historical data shows 25% revenue increase in Q2. Consider preparing for increased working capital needs.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Insight</Badge>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Payment Pattern Analysis</h4>
                    <p className="text-gray-700 text-sm">
                      Client payments are typically 3 days earlier when invoices are sent before the 15th of the month.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-l-yellow-400">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Warning</Badge>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Cash Flow Risk</h4>
                    <p className="text-gray-700 text-sm">
                      Projected cash flow drops below $50k in May. Consider accelerating collections or delaying major expenses.
                    </p>
                  </div>

                  <div className="p-4 bg-indigo-50 rounded-lg border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100">Prediction</Badge>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">Growth Forecast</h4>
                    <p className="text-gray-700 text-sm">
                      Based on current trends, your business is on track for 18% year-over-year growth with stable cash flow.
                    </p>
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
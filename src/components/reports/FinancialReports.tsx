import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Progress } from "../ui/progress";
import { Sparkles, Download, BarChart, PieChart, TrendingUp, Calendar, CheckCircle, Brain } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ProfitLossStatement } from "./ProfitLossStatement";
import { BalanceSheet } from "./BalanceSheet";
import { CashFlowStatement } from "./CashFlowStatement";
import { TaxSummary } from "./TaxSummary";

export function FinancialReports() {
  const [currentView, setCurrentView] = useState<string | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [reportGenerated, setReportGenerated] = useState(false);

  if (currentView === 'profit-loss') {
    return <ProfitLossStatement onBack={() => setCurrentView(null)} />;
  }
  
  if (currentView === 'balance-sheet') {
    return <BalanceSheet onBack={() => setCurrentView(null)} />;
  }
  
  if (currentView === 'cash-flow') {
    return <CashFlowStatement onBack={() => setCurrentView(null)} />;
  }
  
  if (currentView === 'tax-summary') {
    return <TaxSummary onBack={() => setCurrentView(null)} />;
  }

  const handleGenerateReport = () => {
    setIsGeneratingReport(true);
    setGenerationProgress(0);
    setReportGenerated(false);

    // Simulate AI report generation process
    const steps = [
      { progress: 20, message: "Analyzing financial data..." },
      { progress: 40, message: "Processing expense categories..." },
      { progress: 60, message: "Generating revenue insights..." },
      { progress: 80, message: "Creating trend analysis..." },
      { progress: 100, message: "Finalizing comprehensive report..." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setGenerationProgress(steps[currentStep].progress);
        currentStep++;
      } else {
        clearInterval(interval);
        setReportGenerated(true);
        setTimeout(() => {
          setIsGeneratingReport(false);
          setGenerationProgress(0);
          setReportGenerated(false);
          toast.success("AI Financial Report generated successfully!");
        }, 1500);
      }
    }, 800);
  };
  const reportTypes = [
    {
      title: "Profit & Loss Statement",
      description: "AI-generated P&L with trend analysis and recommendations",
      status: "Generated",
      lastUpdated: "2 hours ago",
      icon: BarChart,
    },
    {
      title: "Balance Sheet",
      description: "Real-time balance sheet with automated categorization",
      status: "Ready", 
      lastUpdated: "1 day ago",
      icon: PieChart,
    },
    {
      title: "Cash Flow Statement",
      description: "Cash flow analysis with predictive insights",
      status: "Generating",
      lastUpdated: "In progress",
      icon: TrendingUp,
    },
    {
      title: "Tax Summary Report",
      description: "Tax-ready financial summary with deduction optimization",
      status: "Ready",
      lastUpdated: "3 days ago", 
      icon: Calendar,
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Generated':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Generated</Badge>;
      case 'Ready':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Ready</Badge>;
      case 'Generating':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Generating</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Financial Reports</h1>
            <p className="text-gray-600 mb-6">
              AI-powered financial reporting for Durian Furniture with intelligent insights and automation
            </p>
            
            <Button 
              className="text-white hover:opacity-90 flex items-center space-x-2"
              style={{ backgroundColor: '#4F46E5' }}
              size="lg"
              onClick={handleGenerateReport}
              disabled={isGeneratingReport}
            >
              <Sparkles className="h-5 w-5" />
              <span>{isGeneratingReport ? "Generating..." : "Generate AI Report"}</span>
            </Button>
          </div>

          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {reportTypes.map((report, index) => (
              <Card key={index} className="bg-white shadow-sm border-0 rounded-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <report.icon className="h-6 w-6 text-gray-600" />
                      <CardTitle className="text-lg">{report.title}</CardTitle>
                    </div>
                    {getStatusBadge(report.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">{report.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Updated {report.lastUpdated}</span>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          if (index === 0) setCurrentView('profit-loss');
                          if (index === 1) setCurrentView('balance-sheet');
                          if (index === 2) setCurrentView('cash-flow');
                          if (index === 3) setCurrentView('tax-summary');
                        }}
                      >
                        View
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Insights Panel */}
          <Card className="bg-white shadow-sm border-0 rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5" style={{ color: '#4F46E5' }} />
                <span>AI Financial Insights</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
                  <h4 className="font-semibold text-gray-900 mb-2">Furniture Sales Growth</h4>
                  <p className="text-gray-700 text-sm">
                    Premium furniture sales increased by 28% this quarter. Custom design services showing exceptional growth with 42% higher margins than standard products.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border-l-4" style={{ borderLeftColor: '#22C55E' }}>
                  <h4 className="font-semibold text-gray-900 mb-2">Material Cost Optimization</h4>
                  <p className="text-gray-700 text-sm">
                    AI detected potential savings of $12,500/month by optimizing wood sourcing and negotiating bulk purchase agreements with premium suppliers.
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-l-yellow-400">
                  <h4 className="font-semibold text-gray-900 mb-2">Equipment Depreciation Strategy</h4>
                  <p className="text-gray-700 text-sm">
                    Consider Section 179 deduction for new CNC machinery purchase. Estimated tax savings: $18,500 while improving production efficiency by 35%.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Report Generation Dialog */}
          <Dialog open={isGeneratingReport} onOpenChange={() => {}}>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" style={{ color: '#4F46E5' }} />
                  <span>Generating AI Financial Report</span>
                </DialogTitle>
                <DialogDescription>
                  AI is analyzing your financial data to generate comprehensive insights and recommendations.
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                {!reportGenerated ? (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{generationProgress}%</span>
                      </div>
                      <Progress value={generationProgress} className="h-2" />
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: '#4F46E5' }}></div>
                      <div>
                        <p className="font-medium text-gray-900">Analyzing Financial Data</p>
                        <p className="text-sm text-gray-600">Processing revenue, expenses, and cash flow patterns...</p>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">What's being generated:</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Revenue trend analysis and forecasting</li>
                        <li>• Expense categorization and optimization</li>
                        <li>• Cash flow predictions and insights</li>
                        <li>• Tax optimization recommendations</li>
                        <li>• Business performance metrics</li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="flex justify-center">
                      <div className="rounded-full bg-green-100 p-3">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Report Generated Successfully!</h4>
                      <p className="text-sm text-gray-600">
                        Your comprehensive AI financial report is ready with actionable insights for Durian Furniture.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}
import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Input } from "../ui/input";
import { Brain, Upload, Search, Filter, Plus } from "lucide-react";
import { AddExpenseForm } from "../forms/AddExpenseForm";
import { UploadReceiptForm } from "../forms/UploadReceiptForm";

interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  vendor: string;
  aiConfidence: number;
  receipt: boolean;
}

const mockExpenses: Expense[] = [
  {
    id: "EXP-001",
    description: "Premium wood materials - Teak lumber",
    amount: 4850.00,
    category: "Raw Materials",
    date: "2024-01-15",
    vendor: "TimberCraft Suppliers",
    aiConfidence: 98,
    receipt: true
  },
  {
    id: "EXP-002", 
    description: "Furniture hardware - High-quality hinges and handles",
    amount: 1250.75,
    category: "Hardware",
    date: "2024-01-16",
    vendor: "Premium Hardware Co.",
    aiConfidence: 96,
    receipt: true
  },
  {
    id: "EXP-003",
    description: "Manufacturing equipment maintenance",
    amount: 820.00,
    category: "Equipment Maintenance",
    date: "2024-01-18",
    vendor: "Industrial Services Ltd.",
    aiConfidence: 94,
    receipt: true
  },
  {
    id: "EXP-004",
    description: "Delivery truck fuel and maintenance",
    amount: 385.50,
    category: "Transportation",
    date: "2024-01-20",
    vendor: "Fleet Services",
    aiConfidence: 97,
    receipt: true
  },
  {
    id: "EXP-005",
    description: "Showroom utilities - electricity and heating",
    amount: 425.80,
    category: "Utilities",
    date: "2024-01-22",
    vendor: "City Power & Gas",
    aiConfidence: 99,
    receipt: false
  }
];

function getConfidenceBadge(confidence: number) {
  if (confidence >= 90) {
    return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">High</Badge>;
  } else if (confidence >= 75) {
    return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium</Badge>;
  } else {
    return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Low</Badge>;
  }
}

export function ExpenseManagement() {
  const [expenseData, setExpenseData] = useState(mockExpenses);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isUploadReceiptOpen, setIsUploadReceiptOpen] = useState(false);

  const handleAddExpense = (newExpense: any) => {
    setExpenseData([newExpense, ...expenseData]);
  };
  const categoryStats = [
    { category: "Raw Materials", amount: 45800, percentage: 35 },
    { category: "Hardware", amount: 18400, percentage: 14 },
    { category: "Transportation", amount: 22500, percentage: 17 },
    { category: "Equipment Maintenance", amount: 15600, percentage: 12 },
    { category: "Utilities", amount: 14200, percentage: 11 },
    { category: "Other", amount: 14500, percentage: 11 }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Expense Management</h1>
            <p className="text-gray-600 mb-6">
              AI-powered expense categorization and management
            </p>
            
            <div className="flex space-x-3">
              <Button 
                className="text-white hover:opacity-90 flex items-center space-x-2"
                style={{ backgroundColor: '#4F46E5' }}
                onClick={() => setIsUploadReceiptOpen(true)}
              >
                <Upload className="h-4 w-4" />
                <span>Upload Receipt</span>
              </Button>
              <Button 
                variant="outline"
                className="flex items-center space-x-2"
                onClick={() => setIsAddExpenseOpen(true)}
              >
                <Plus className="h-4 w-4" />
                <span>Add Expense</span>
              </Button>
            </div>
          </div>

          {/* AI Categorization Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <Card className="bg-white shadow-sm border-0 rounded-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="h-5 w-5" style={{ color: '#4F46E5' }} />
                    <span>AI Categorization Performance</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Accuracy Rate</span>
                      <span className="font-semibold text-gray-900">94.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Auto-categorized This Month</span>
                      <span className="font-semibold text-gray-900">247 expenses</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Time Saved</span>
                      <span className="font-semibold text-gray-900">12.5 hours</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardHeader>
                <CardTitle>Monthly Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categoryStats.slice(0, 4).map((cat, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{cat.category}</span>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">${cat.amount.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{cat.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Expense Table */}
          <Card className="bg-white shadow-sm border-0 rounded-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Expenses</CardTitle>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search expenses..." 
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-200">
                    <TableHead className="text-gray-600 font-medium">Date</TableHead>
                    <TableHead className="text-gray-600 font-medium">Category</TableHead>
                    <TableHead className="text-gray-600 font-medium">Description</TableHead>
                    <TableHead className="text-gray-600 font-medium">Vendor</TableHead>
                    <TableHead className="text-gray-600 font-medium">Amount</TableHead>
                    <TableHead className="text-gray-600 font-medium">AI Confidence</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenseData.map((expense) => (
                    <TableRow key={expense.id} className="border-gray-200 hover:bg-gray-50">
                      <TableCell className="text-gray-700">{new Date(expense.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{expense.category}</Badge>
                      </TableCell>
                      <TableCell className="text-gray-900">{expense.description}</TableCell>
                      <TableCell className="text-gray-700">{expense.vendor}</TableCell>
                      <TableCell className="text-gray-900">${expense.amount.toFixed(2)}</TableCell>
                      <TableCell>{getConfidenceBadge(expense.aiConfidence)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Form Modals */}
          <AddExpenseForm 
            isOpen={isAddExpenseOpen}
            onClose={() => setIsAddExpenseOpen(false)}
            onAdd={handleAddExpense}
          />
          
          <UploadReceiptForm 
            isOpen={isUploadReceiptOpen}
            onClose={() => setIsUploadReceiptOpen(false)}
            onUpload={handleAddExpense}
          />
        </div>
      </main>
    </div>
  );
}
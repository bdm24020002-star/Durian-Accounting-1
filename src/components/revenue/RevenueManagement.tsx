import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "../ui/dialog";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { TrendingUp, Plus, Search, Filter, DollarSign, Calendar, Sparkles } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface RevenueEntry {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  client: string;
  status: 'received' | 'pending' | 'invoiced';
  paymentMethod: string;
}

const mockRevenue: RevenueEntry[] = [
  {
    id: "REV-001",
    description: "Premium dining set - Mahogany collection",
    amount: 15750.00,
    category: "Furniture Sales",
    date: "2024-01-15",
    client: "Luxury Homes & Interiors",
    status: "received",
    paymentMethod: "Bank Transfer"
  },
  {
    id: "REV-002", 
    description: "Custom office workstations design & delivery",
    amount: 8420.00,
    category: "Custom Design",
    date: "2024-01-18",
    client: "Modern Office Solutions",
    status: "pending",
    paymentMethod: "Check"
  },
  {
    id: "REV-003",
    description: "Hotel suite furniture package - 50 units",
    amount: 24650.00,
    category: "Bulk Orders",
    date: "2024-01-20",
    client: "Elite Hotel Group",
    status: "invoiced",
    paymentMethod: "Bank Transfer"
  },
  {
    id: "REV-004",
    description: "Living room consultation & furniture package",
    amount: 6850.00,
    category: "Consultation",
    date: "2024-01-22",
    client: "Residential Design Co.",
    status: "received",
    paymentMethod: "Credit Card"
  },
  {
    id: "REV-005",
    description: "Corporate meeting room furniture",
    amount: 12300.00,
    category: "Corporate Sales",
    date: "2024-01-25",
    client: "Corporate Furnishings Ltd.",
    status: "received",
    paymentMethod: "Bank Transfer"
  }
];

function getStatusBadge(status: string) {
  switch (status) {
    case 'received':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Received</Badge>;
    case 'pending':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
    case 'invoiced':
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Invoiced</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export function RevenueManagement() {
  const [revenueData, setRevenueData] = useState(mockRevenue);
  const [isAddRevenueOpen, setIsAddRevenueOpen] = useState(false);
  const [newRevenue, setNewRevenue] = useState({
    description: '',
    amount: '',
    category: '',
    client: '',
    status: 'received' as const,
    paymentMethod: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categoryStats = [
    { category: "Furniture Sales", amount: 185400, percentage: 45 },
    { category: "Custom Design", amount: 92300, percentage: 22 },
    { category: "Bulk Orders", amount: 68900, percentage: 17 },
    { category: "Consultation", amount: 34200, percentage: 8 },
    { category: "Corporate Sales", amount: 32800, percentage: 8 }
  ];

  const handleAddRevenue = () => {
    if (!newRevenue.description || !newRevenue.amount || !newRevenue.category || !newRevenue.client) {
      toast.error("Please fill in all required fields");
      return;
    }

    const revenue: RevenueEntry = {
      id: `REV-${String(revenueData.length + 1).padStart(3, '0')}`,
      description: newRevenue.description,
      amount: parseFloat(newRevenue.amount),
      category: newRevenue.category,
      date: newRevenue.date,
      client: newRevenue.client,
      status: newRevenue.status,
      paymentMethod: newRevenue.paymentMethod || 'Bank Transfer'
    };

    setRevenueData([revenue, ...revenueData]);
    setNewRevenue({
      description: '',
      amount: '',
      category: '',
      client: '',
      status: 'received',
      paymentMethod: '',
      date: new Date().toISOString().split('T')[0]
    });
    setIsAddRevenueOpen(false);
    toast.success("Revenue entry added successfully!");
  };

  const totalRevenue = revenueData.reduce((sum, rev) => sum + rev.amount, 0);
  const receivedRevenue = revenueData.filter(rev => rev.status === 'received').reduce((sum, rev) => sum + rev.amount, 0);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Revenue Management</h1>
            <p className="text-gray-600 mb-6">
              Track and analyze furniture sales revenue with AI-powered insights
            </p>
            
            <Dialog open={isAddRevenueOpen} onOpenChange={setIsAddRevenueOpen}>
              <DialogTrigger asChild>
                <Button 
                  className="text-white hover:opacity-90 flex items-center space-x-2"
                  style={{ backgroundColor: '#4F46E5' }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Revenue</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Add New Revenue Entry</DialogTitle>
                  <DialogDescription>
                    Enter details for a new revenue entry to track your furniture business income.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="description" className="text-right">Description</Label>
                    <Textarea
                      id="description"
                      value={newRevenue.description}
                      onChange={(e) => setNewRevenue({...newRevenue, description: e.target.value})}
                      className="col-span-3"
                      placeholder="Describe the revenue source..."
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="amount" className="text-right">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      value={newRevenue.amount}
                      onChange={(e) => setNewRevenue({...newRevenue, amount: e.target.value})}
                      className="col-span-3"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">Category</Label>
                    <Select value={newRevenue.category} onValueChange={(value) => setNewRevenue({...newRevenue, category: value})}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Furniture Sales">Furniture Sales</SelectItem>
                        <SelectItem value="Custom Design">Custom Design</SelectItem>
                        <SelectItem value="Bulk Orders">Bulk Orders</SelectItem>
                        <SelectItem value="Consultation">Consultation</SelectItem>
                        <SelectItem value="Corporate Sales">Corporate Sales</SelectItem>
                        <SelectItem value="Installation">Installation</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="client" className="text-right">Client</Label>
                    <Input
                      id="client"
                      value={newRevenue.client}
                      onChange={(e) => setNewRevenue({...newRevenue, client: e.target.value})}
                      className="col-span-3"
                      placeholder="Client name"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="status" className="text-right">Status</Label>
                    <Select value={newRevenue.status} onValueChange={(value: 'received' | 'pending' | 'invoiced') => setNewRevenue({...newRevenue, status: value})}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="received">Received</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="invoiced">Invoiced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="paymentMethod" className="text-right">Payment Method</Label>
                    <Select value={newRevenue.paymentMethod} onValueChange={(value) => setNewRevenue({...newRevenue, paymentMethod: value})}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                        <SelectItem value="Credit Card">Credit Card</SelectItem>
                        <SelectItem value="Check">Check</SelectItem>
                        <SelectItem value="Cash">Cash</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newRevenue.date}
                      onChange={(e) => setNewRevenue({...newRevenue, date: e.target.value})}
                      className="col-span-3"
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddRevenueOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddRevenue} style={{ backgroundColor: '#4F46E5' }}>
                    Add Revenue
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Revenue Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <Card className="bg-white shadow-sm border-0 rounded-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Sparkles className="h-5 w-5" style={{ color: '#4F46E5' }} />
                    <span>AI Revenue Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Revenue</span>
                        <span className="font-semibold text-gray-900">${totalRevenue.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Received Revenue</span>
                        <span className="font-semibold text-gray-900">${receivedRevenue.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Average Order Value</span>
                        <span className="font-semibold text-gray-900">${(totalRevenue / revenueData.length).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Growth Rate</span>
                        <span className="font-semibold text-green-600">+28.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Custom Design Margin</span>
                        <span className="font-semibold text-gray-900">42%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Conversion Rate</span>
                        <span className="font-semibold text-gray-900">87.3%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardHeader>
                <CardTitle>Revenue by Category</CardTitle>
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

          {/* Revenue Table */}
          <Card className="bg-white shadow-sm border-0 rounded-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Revenue Entries</CardTitle>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search revenue..." 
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
                    <TableHead className="text-gray-600 font-medium">Description</TableHead>
                    <TableHead className="text-gray-600 font-medium">Amount</TableHead>
                    <TableHead className="text-gray-600 font-medium">Category</TableHead>
                    <TableHead className="text-gray-600 font-medium">Client</TableHead>
                    <TableHead className="text-gray-600 font-medium">Date</TableHead>
                    <TableHead className="text-gray-600 font-medium">Status</TableHead>
                    <TableHead className="text-gray-600 font-medium">Payment Method</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {revenueData.map((revenue) => (
                    <TableRow key={revenue.id} className="border-gray-200 hover:bg-gray-50">
                      <TableCell className="text-gray-900">{revenue.description}</TableCell>
                      <TableCell className="text-gray-900 font-medium">${revenue.amount.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{revenue.category}</Badge>
                      </TableCell>
                      <TableCell className="text-gray-700">{revenue.client}</TableCell>
                      <TableCell className="text-gray-700">{new Date(revenue.date).toLocaleDateString()}</TableCell>
                      <TableCell>{getStatusBadge(revenue.status)}</TableCell>
                      <TableCell className="text-gray-700">{revenue.paymentMethod}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
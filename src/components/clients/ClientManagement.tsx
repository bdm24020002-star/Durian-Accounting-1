import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "../ui/dropdown-menu";
import { Users, Plus, Search, Filter, MoreHorizontal, Mail, Phone, Eye, TrendingUp, Edit, Trash2, FileText, MessageSquare, CreditCard } from "lucide-react";
import { AddClientForm } from "../forms/AddClientForm";
import { toast } from "sonner@2.0.3";

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalRevenue: number;
  outstandingAmount: number;
  lastInvoice: string;
  status: 'Active' | 'Inactive' | 'Overdue';
  paymentTrend: 'Improving' | 'Stable' | 'Declining';
}

const mockClients: Client[] = [
  {
    id: "CLT-001",
    name: "Luxury Homes & Interiors",
    email: "billing@luxuryhomes.com",
    phone: "(555) 123-4567",
    totalRevenue: 125600,
    outstandingAmount: 15750,
    lastInvoice: "2024-01-15",
    status: "Active",
    paymentTrend: "Stable"
  },
  {
    id: "CLT-002",
    name: "Modern Office Solutions",
    email: "finance@modernofficeco.com",
    phone: "(555) 234-5678", 
    totalRevenue: 89400,
    outstandingAmount: 0,
    lastInvoice: "2024-01-18",
    status: "Active",
    paymentTrend: "Improving"
  },
  {
    id: "CLT-003",
    name: "Elite Hotel Group",
    email: "procurement@elitehotels.com",
    phone: "(555) 345-6789",
    totalRevenue: 248200,
    outstandingAmount: 24650,
    lastInvoice: "2024-01-20",
    status: "Overdue",
    paymentTrend: "Declining"
  },
  {
    id: "CLT-004",
    name: "Residential Design Co.",
    email: "payments@residentialdesign.net",
    phone: "(555) 456-7890",
    totalRevenue: 58500,
    outstandingAmount: 6850,
    lastInvoice: "2024-01-22",
    status: "Active",
    paymentTrend: "Stable"
  },
  {
    id: "CLT-005",
    name: "Corporate Furnishings Ltd.",
    email: "billing@corpfurnish.com",
    phone: "(555) 567-8901",
    totalRevenue: 187800,
    outstandingAmount: 12300,
    lastInvoice: "2024-01-25",
    status: "Active",
    paymentTrend: "Improving"
  }
];

function getStatusBadge(status: string) {
  switch (status) {
    case 'Active':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>;
    case 'Inactive':
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inactive</Badge>;
    case 'Overdue':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Overdue</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getTrendBadge(trend: string) {
  switch (trend) {
    case 'Improving':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">📈 Improving</Badge>;
    case 'Stable':
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">➖ Stable</Badge>;
    case 'Declining':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">📉 Declining</Badge>;
    default:
      return <Badge variant="secondary">{trend}</Badge>;
  }
}

export function ClientManagement() {
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [clients, setClients] = useState(mockClients);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isClientDetailsOpen, setIsClientDetailsOpen] = useState(false);

  const handleAddClient = (newClient: any) => {
    setClients(prev => [newClient, ...prev]);
  };

  const handleViewClient = (client: Client) => {
    setSelectedClient(client);
    setIsClientDetailsOpen(true);
  };

  const handleEditClient = (client: Client) => {
    toast.success(`Edit client: ${client.name}`);
    // TODO: Implement edit functionality
  };

  const handleDeleteClient = (client: Client) => {
    if (confirm(`Are you sure you want to delete ${client.name}?`)) {
      setClients(prev => prev.filter(c => c.id !== client.id));
      toast.success(`${client.name} has been deleted`);
    }
  };

  const handleCreateInvoice = (client: Client) => {
    toast.success(`Creating invoice for ${client.name}`);
    // TODO: Implement create invoice functionality
  };

  const handleSendMessage = (client: Client) => {
    toast.success(`Opening message to ${client.name}`);
    // TODO: Implement messaging functionality
  };

  const handleViewPayments = (client: Client) => {
    toast.success(`Viewing payment history for ${client.name}`);
    // TODO: Implement payment history functionality
  };

  const clientStats = {
    totalClients: clients.length,
    activeClients: clients.filter(c => c.status === 'Active').length,
    totalRevenue: clients.reduce((sum, c) => sum + c.totalRevenue, 0),
    outstandingAmount: clients.reduce((sum, c) => sum + c.outstandingAmount, 0)
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Client Management</h1>
            <p className="text-gray-600 mb-6">
              Manage client relationships and track payment patterns
            </p>
            
            <Button 
              className="text-white hover:opacity-90 flex items-center space-x-2"
              style={{ backgroundColor: '#4F46E5' }}
              onClick={() => setIsAddClientOpen(true)}
            >
              <Plus className="h-4 w-4" />
              <span>Add New Client</span>
            </Button>
          </div>

          {/* Client Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Total Clients</p>
                    <p className="text-2xl font-semibold text-gray-900">{clientStats.totalClients}</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-100">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0 rounded-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Active Clients</p>
                    <p className="text-2xl font-semibold text-gray-900">{clientStats.activeClients}</p>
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
                    <p className="text-gray-600 text-sm mb-1">Total Revenue</p>
                    <p className="text-2xl font-semibold text-gray-900">${clientStats.totalRevenue.toLocaleString()}</p>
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
                    <p className="text-gray-600 text-sm mb-1">Outstanding</p>
                    <p className="text-2xl font-semibold text-gray-900">${clientStats.outstandingAmount.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-full bg-yellow-100">
                    <TrendingUp className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Client Table */}
          <Card className="bg-white shadow-sm border-0 rounded-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Client Directory</CardTitle>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search clients..." 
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
                    <TableHead className="text-gray-600 font-medium">Client</TableHead>
                    <TableHead className="text-gray-600 font-medium">Total Revenue</TableHead>
                    <TableHead className="text-gray-600 font-medium">Outstanding</TableHead>
                    <TableHead className="text-gray-600 font-medium">Last Invoice</TableHead>
                    <TableHead className="text-gray-600 font-medium">Status</TableHead>
                    <TableHead className="text-gray-600 font-medium">Payment Trend</TableHead>
                    <TableHead className="text-gray-600 font-medium">Contact</TableHead>
                    <TableHead className="text-gray-600 font-medium text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((client) => (
                    <TableRow key={client.id} className="border-gray-200 hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">{client.name}</div>
                          <div className="text-sm text-gray-500">{client.id}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-900">${client.totalRevenue.toLocaleString()}</TableCell>
                      <TableCell className={client.outstandingAmount > 0 ? "text-red-600" : "text-gray-900"}>
                        ${client.outstandingAmount.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-gray-700">{new Date(client.lastInvoice).toLocaleDateString()}</TableCell>
                      <TableCell>{getStatusBadge(client.status)}</TableCell>
                      <TableCell>{getTrendBadge(client.paymentTrend)}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Mail className="h-3 w-3 text-gray-400" />
                            <span className="text-sm text-gray-700">{client.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span className="text-sm text-gray-700">{client.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="p-2"
                            onClick={() => handleViewClient(client)}
                          >
                            <Eye className="h-4 w-4 text-gray-600" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="p-2">
                                <MoreHorizontal className="h-4 w-4 text-gray-600" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem onClick={() => handleEditClient(client)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Client
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleCreateInvoice(client)}>
                                <FileText className="h-4 w-4 mr-2" />
                                Create Invoice
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleSendMessage(client)}>
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Send Message
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewPayments(client)}>
                                <CreditCard className="h-4 w-4 mr-2" />
                                View Payments
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleDeleteClient(client)}
                                className="text-red-600 focus:text-red-600"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Client
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          
          {/* Add Client Form */}
          <AddClientForm
            isOpen={isAddClientOpen}
            onClose={() => setIsAddClientOpen(false)}
            onAdd={handleAddClient}
          />

          {/* Client Details Modal */}
          <Dialog open={isClientDetailsOpen} onOpenChange={setIsClientDetailsOpen}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5" style={{ color: '#4F46E5' }} />
                  <span>Client Details</span>
                </DialogTitle>
              </DialogHeader>
              
              {selectedClient && (
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Company Name</label>
                        <p className="text-gray-900">{selectedClient.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Client ID</label>
                        <p className="text-gray-900">{selectedClient.id}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Email</label>
                        <p className="text-gray-900">{selectedClient.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Phone</label>
                        <p className="text-gray-900">{selectedClient.phone}</p>
                      </div>
                    </div>
                  </div>

                  {/* Financial Summary */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-900">Financial Summary</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <label className="text-sm font-medium text-green-700">Total Revenue</label>
                        <p className="text-2xl font-semibold text-green-900">${selectedClient.totalRevenue.toLocaleString()}</p>
                      </div>
                      <div className={`p-4 rounded-lg ${selectedClient.outstandingAmount > 0 ? 'bg-red-50' : 'bg-gray-50'}`}>
                        <label className={`text-sm font-medium ${selectedClient.outstandingAmount > 0 ? 'text-red-700' : 'text-gray-700'}`}>
                          Outstanding Amount
                        </label>
                        <p className={`text-2xl font-semibold ${selectedClient.outstandingAmount > 0 ? 'text-red-900' : 'text-gray-900'}`}>
                          ${selectedClient.outstandingAmount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-900">Status Information</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-600">Status</label>
                        <div className="mt-1">{getStatusBadge(selectedClient.status)}</div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Payment Trend</label>
                        <div className="mt-1">{getTrendBadge(selectedClient.paymentTrend)}</div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600">Last Invoice</label>
                        <p className="text-gray-900">{new Date(selectedClient.lastInvoice).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-3 pt-4 border-t">
                    <Button variant="outline" onClick={() => handleSendMessage(selectedClient)}>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                    <Button variant="outline" onClick={() => handleCreateInvoice(selectedClient)}>
                      <FileText className="h-4 w-4 mr-2" />
                      Create Invoice
                    </Button>
                    <Button 
                      className="text-white"
                      style={{ backgroundColor: '#4F46E5' }}
                      onClick={() => handleEditClient(selectedClient)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Client
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}
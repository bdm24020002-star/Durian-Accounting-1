import { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "../ui/dropdown-menu";
import { MoreHorizontal, Eye, Download, Edit, Trash2, Send, Copy, CheckCircle } from "lucide-react";
import { CreateInvoiceForm } from "../forms/CreateInvoiceForm";
import { toast } from "sonner@2.0.3";

interface Invoice {
  id: string;
  client: string;
  amount: number;
  status: 'pending' | 'sent' | 'paid';
  date: string;
  dueDate: string;
}

const mockInvoices: Invoice[] = [
  {
    id: "INV-001",
    client: "Luxury Homes & Interiors",
    amount: 15750.00,
    status: "paid",
    date: "2024-01-15",
    dueDate: "2024-02-15"
  },
  {
    id: "INV-002", 
    client: "Modern Office Solutions",
    amount: 8420.00,
    status: "sent",
    date: "2024-01-18",
    dueDate: "2024-02-18"
  },
  {
    id: "INV-003",
    client: "Elite Hotel Group",
    amount: 24650.00,
    status: "pending",
    date: "2024-01-20",
    dueDate: "2024-02-20"
  },
  {
    id: "INV-004",
    client: "Residential Design Co.",
    amount: 6850.00,
    status: "paid",
    date: "2024-01-22",
    dueDate: "2024-02-22"
  },
  {
    id: "INV-005",
    client: "Corporate Furnishings Ltd.",
    amount: 12300.00,
    status: "sent",
    date: "2024-01-25",
    dueDate: "2024-02-25"
  }
];

function getStatusBadge(status: string) {
  switch (status) {
    case 'paid':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Paid</Badge>;
    case 'sent':
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Sent</Badge>;
    case 'pending':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export function InvoiceTable() {
  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false);
  const [invoices, setInvoices] = useState(mockInvoices);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isInvoiceDetailsOpen, setIsInvoiceDetailsOpen] = useState(false);

  const handleCreateInvoice = (newInvoice: any) => {
    setInvoices(prev => [newInvoice, ...prev]);
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsInvoiceDetailsOpen(true);
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    toast.success(`Downloading invoice ${invoice.id}`);
    // TODO: Implement actual PDF download
  };

  const handleEditInvoice = (invoice: Invoice) => {
    toast.success(`Edit invoice: ${invoice.id}`);
    // TODO: Implement edit functionality
  };

  const handleSendInvoice = (invoice: Invoice) => {
    if (invoice.status === 'pending') {
      setInvoices(prev => prev.map(inv => 
        inv.id === invoice.id ? { ...inv, status: 'sent' as const } : inv
      ));
      toast.success(`Invoice ${invoice.id} sent to ${invoice.client}`);
    } else {
      toast.success(`Resending invoice ${invoice.id} to ${invoice.client}`);
    }
  };

  const handleMarkAsPaid = (invoice: Invoice) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === invoice.id ? { ...inv, status: 'paid' as const } : inv
    ));
    toast.success(`Invoice ${invoice.id} marked as paid`);
  };

  const handleDuplicateInvoice = (invoice: Invoice) => {
    const duplicatedInvoice = {
      ...invoice,
      id: `INV-${String(Date.now()).slice(-3).padStart(3, '0')}`,
      status: 'pending' as const,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 30 days from now
    };
    setInvoices(prev => [duplicatedInvoice, ...prev]);
    toast.success(`Invoice duplicated as ${duplicatedInvoice.id}`);
  };

  const handleDeleteInvoice = (invoice: Invoice) => {
    if (confirm(`Are you sure you want to delete invoice ${invoice.id}?`)) {
      setInvoices(prev => prev.filter(inv => inv.id !== invoice.id));
      toast.success(`Invoice ${invoice.id} has been deleted`);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border-0">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Invoices</h2>
          <Button 
            className="text-white hover:opacity-90"
            style={{ backgroundColor: '#4F46E5' }}
            onClick={() => setIsCreateInvoiceOpen(true)}
          >
            Create Invoice
          </Button>
        </div>
      </div>
      
      <Table>
        <TableHeader>
          <TableRow className="border-gray-200">
            <TableHead className="text-gray-600 font-medium">Date</TableHead>
            <TableHead className="text-gray-600 font-medium">Invoice ID</TableHead>
            <TableHead className="text-gray-600 font-medium">Client</TableHead>
            <TableHead className="text-gray-600 font-medium">Due Date</TableHead>
            <TableHead className="text-gray-600 font-medium">Status</TableHead>
            <TableHead className="text-gray-600 font-medium">Amount</TableHead>
            <TableHead className="text-gray-600 font-medium text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id} className="border-gray-200 hover:bg-gray-50">
              <TableCell className="text-gray-700">{new Date(invoice.date).toLocaleDateString()}</TableCell>
              <TableCell className="font-medium text-gray-900">{invoice.id}</TableCell>
              <TableCell className="text-gray-700">{invoice.client}</TableCell>
              <TableCell className="text-gray-700">{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
              <TableCell>{getStatusBadge(invoice.status)}</TableCell>
              <TableCell className="text-gray-900">${invoice.amount.toLocaleString()}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-2"
                    onClick={() => handleViewInvoice(invoice)}
                  >
                    <Eye className="h-4 w-4 text-gray-600" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-2"
                    onClick={() => handleDownloadInvoice(invoice)}
                  >
                    <Download className="h-4 w-4 text-gray-600" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="p-2">
                        <MoreHorizontal className="h-4 w-4 text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => handleEditInvoice(invoice)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Invoice
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleSendInvoice(invoice)}>
                        <Send className="h-4 w-4 mr-2" />
                        {invoice.status === 'pending' ? 'Send Invoice' : 'Resend Invoice'}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDuplicateInvoice(invoice)}>
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate Invoice
                      </DropdownMenuItem>
                      {invoice.status !== 'paid' && (
                        <DropdownMenuItem onClick={() => handleMarkAsPaid(invoice)}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark as Paid
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => handleDeleteInvoice(invoice)}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Invoice
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      {/* Create Invoice Form */}
      <CreateInvoiceForm
        isOpen={isCreateInvoiceOpen}
        onClose={() => setIsCreateInvoiceOpen(false)}
        onCreate={handleCreateInvoice}
      />

      {/* Invoice Details Modal */}
      <Dialog open={isInvoiceDetailsOpen} onOpenChange={setIsInvoiceDetailsOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" style={{ color: '#4F46E5' }} />
              <span>Invoice Details</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedInvoice && (
            <div className="space-y-6">
              {/* Invoice Header */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedInvoice.id}</h3>
                    <p className="text-gray-600">Invoice to {selectedInvoice.client}</p>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(selectedInvoice.status)}
                  </div>
                </div>
              </div>

              {/* Invoice Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Invoice Date</label>
                  <p className="text-gray-900">{new Date(selectedInvoice.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Due Date</label>
                  <p className="text-gray-900">{new Date(selectedInvoice.dueDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Client</label>
                  <p className="text-gray-900">{selectedInvoice.client}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Amount</label>
                  <p className="text-2xl font-semibold text-gray-900">${selectedInvoice.amount.toLocaleString()}</p>
                </div>
              </div>

              {/* Payment Status */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-900">Payment Information</h4>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-blue-700">
                      {selectedInvoice.status === 'paid' ? 'Payment received' : 
                       selectedInvoice.status === 'sent' ? 'Awaiting payment' : 'Payment pending'}
                    </span>
                    <span className="font-medium text-blue-900">
                      ${selectedInvoice.amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between pt-4 border-t">
                <div className="space-x-3">
                  <Button variant="outline" onClick={() => handleDownloadInvoice(selectedInvoice)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" onClick={() => handleSendInvoice(selectedInvoice)}>
                    <Send className="h-4 w-4 mr-2" />
                    {selectedInvoice.status === 'pending' ? 'Send Invoice' : 'Resend'}
                  </Button>
                </div>
                <div className="space-x-3">
                  {selectedInvoice.status !== 'paid' && (
                    <Button 
                      variant="outline" 
                      onClick={() => handleMarkAsPaid(selectedInvoice)}
                      className="text-green-600 border-green-600 hover:bg-green-50"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Paid
                    </Button>
                  )}
                  <Button 
                    className="text-white"
                    style={{ backgroundColor: '#4F46E5' }}
                    onClick={() => handleEditInvoice(selectedInvoice)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Invoice
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner@2.0.3";

interface AddExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (expense: any) => void;
}

export function AddExpenseForm({ isOpen, onClose, onAdd }: AddExpenseFormProps) {
  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: '',
    vendor: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = () => {
    if (!newExpense.description || !newExpense.amount || !newExpense.category || !newExpense.vendor) {
      toast.error("Please fill in all required fields");
      return;
    }

    const expense = {
      id: `EXP-${String(Date.now()).slice(-3)}`,
      description: newExpense.description,
      amount: parseFloat(newExpense.amount),
      category: newExpense.category,
      date: newExpense.date,
      vendor: newExpense.vendor,
      aiConfidence: Math.floor(Math.random() * 10) + 90, // Simulate AI confidence
      receipt: false
    };

    onAdd(expense);
    setNewExpense({
      description: '',
      amount: '',
      category: '',
      vendor: '',
      date: new Date().toISOString().split('T')[0]
    });
    onClose();
    toast.success("Expense added successfully!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Expense</DialogTitle>
          <DialogDescription>
            Enter details for a new business expense to track your costs.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">Description</Label>
            <Textarea
              id="description"
              value={newExpense.description}
              onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
              className="col-span-3"
              placeholder="Describe the expense..."
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={newExpense.amount}
              onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
              className="col-span-3"
              placeholder="0.00"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">Category</Label>
            <Select value={newExpense.category} onValueChange={(value) => setNewExpense({...newExpense, category: value})}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Raw Materials">Raw Materials</SelectItem>
                <SelectItem value="Hardware">Hardware</SelectItem>
                <SelectItem value="Equipment Maintenance">Equipment Maintenance</SelectItem>
                <SelectItem value="Transportation">Transportation</SelectItem>
                <SelectItem value="Utilities">Utilities</SelectItem>
                <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                <SelectItem value="Professional Services">Professional Services</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
                <SelectItem value="Insurance">Insurance</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="vendor" className="text-right">Vendor</Label>
            <Input
              id="vendor"
              value={newExpense.vendor}
              onChange={(e) => setNewExpense({...newExpense, vendor: e.target.value})}
              className="col-span-3"
              placeholder="Vendor name"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">Date</Label>
            <Input
              id="date"
              type="date"
              value={newExpense.date}
              onChange={(e) => setNewExpense({...newExpense, date: e.target.value})}
              className="col-span-3"
            />
          </div>
        </div>
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} style={{ backgroundColor: '#4F46E5' }}>
            Add Expense
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
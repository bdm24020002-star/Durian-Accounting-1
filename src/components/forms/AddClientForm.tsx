import React, { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { UserPlus, Mail, Phone, MapPin, Building, CreditCard } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface AddClientFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (client: any) => void;
}

const businessTypes = [
  "Residential Design",
  "Commercial Office",
  "Hospitality",
  "Healthcare",
  "Educational",
  "Retail",
  "Real Estate",
  "Other"
];

const paymentTerms = [
  "Due on Receipt",
  "Net 15 Days",
  "Net 30 Days", 
  "Net 45 Days",
  "Net 60 Days"
];

export const AddClientForm = React.forwardRef<
  HTMLDivElement,
  AddClientFormProps
>(({ isOpen, onClose, onAdd }, ref) => {
  const [formData, setFormData] = useState({
    // Basic Information
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    
    // Business Details
    businessType: "",
    paymentTerms: "Net 30 Days",
    taxId: "",
    
    // Address
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Malaysia",
    
    // Financial
    creditLimit: "",
    discountRate: "",
    
    // Preferences
    preferredContact: "email",
    autoSendInvoices: false,
    autoSendReminders: true,
    
    // Notes
    notes: ""
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.companyName || !formData.contactPerson || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    const newClient = {
      id: `CLT-${String(Date.now()).slice(-3).padStart(3, '0')}`,
      name: formData.companyName,
      contactPerson: formData.contactPerson,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      businessType: formData.businessType,
      paymentTerms: formData.paymentTerms,
      taxId: formData.taxId,
      address: {
        street: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country
      },
      financial: {
        creditLimit: formData.creditLimit ? Number(formData.creditLimit) : null,
        discountRate: formData.discountRate ? Number(formData.discountRate) : 0
      },
      preferences: {
        preferredContact: formData.preferredContact,
        autoSendInvoices: formData.autoSendInvoices,
        autoSendReminders: formData.autoSendReminders
      },
      notes: formData.notes,
      totalRevenue: 0,
      outstandingAmount: 0,
      lastInvoice: null,
      status: "Active" as const,
      paymentTrend: "Stable" as const,
      createdDate: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    };

    onAdd(newClient);
    toast.success(`${formData.companyName} has been added as a new client!`);
    
    // Reset form
    setFormData({
      companyName: "",
      contactPerson: "",
      email: "",
      phone: "",
      website: "",
      businessType: "",
      paymentTerms: "Net 30 Days",
      taxId: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "Malaysia",
      creditLimit: "",
      discountRate: "",
      preferredContact: "email",
      autoSendInvoices: false,
      autoSendReminders: true,
      notes: ""
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto" ref={ref}>
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <UserPlus className="h-5 w-5" style={{ color: '#4F46E5' }} />
            <span>Add New Client</span>
          </DialogTitle>
          <DialogDescription>
            Add a new client to your Durian Furniture customer database with complete contact and business information.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
              <Building className="h-4 w-4" />
              <span>Basic Information</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange("companyName", e.target.value)}
                  placeholder="e.g., Elite Interior Design Co."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPerson">Contact Person *</Label>
                <Input
                  id="contactPerson"
                  value={formData.contactPerson}
                  onChange={(e) => handleInputChange("contactPerson", e.target.value)}
                  placeholder="Primary contact name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="contact@company.com"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+60 3-1234 5678"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                  placeholder="https://www.company.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type</Label>
                <Select onValueChange={(value) => handleInputChange("businessType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>Address Information</span>
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="123 Business Street"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    placeholder="Kuala Lumpur"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    placeholder="Selangor"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zipCode">Postal Code</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange("zipCode", e.target.value)}
                    placeholder="50000"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Financial Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
              <CreditCard className="h-4 w-4" />
              <span>Financial Settings</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="paymentTerms">Payment Terms</Label>
                <Select onValueChange={(value) => handleInputChange("paymentTerms", value)} defaultValue="Net 30 Days">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentTerms.map((term) => (
                      <SelectItem key={term} value={term}>
                        {term}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="creditLimit">Credit Limit (RM)</Label>
                <Input
                  id="creditLimit"
                  type="number"
                  min="0"
                  step="100"
                  value={formData.creditLimit}
                  onChange={(e) => handleInputChange("creditLimit", e.target.value)}
                  placeholder="50000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="discountRate">Discount Rate (%)</Label>
                <Input
                  id="discountRate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  value={formData.discountRate}
                  onChange={(e) => handleInputChange("discountRate", e.target.value)}
                  placeholder="5"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxId">Tax ID / Registration Number</Label>
              <Input
                id="taxId"
                value={formData.taxId}
                onChange={(e) => handleInputChange("taxId", e.target.value)}
                placeholder="Company registration or tax ID"
              />
            </div>
          </div>

          {/* Communication Preferences */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Communication Preferences</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                <Select onValueChange={(value) => handleInputChange("preferredContact", value)} defaultValue="email">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="both">Both Email & Phone</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 pt-6">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="autoSendInvoices"
                    checked={formData.autoSendInvoices}
                    onCheckedChange={(checked) => handleInputChange("autoSendInvoices", !!checked)}
                  />
                  <Label htmlFor="autoSendInvoices" className="text-sm">
                    Auto-send invoices to this client
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="autoSendReminders"
                    checked={formData.autoSendReminders}
                    onCheckedChange={(checked) => handleInputChange("autoSendReminders", !!checked)}
                  />
                  <Label htmlFor="autoSendReminders" className="text-sm">
                    Send payment reminders automatically
                  </Label>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Add any additional notes about this client..."
              rows={3}
            />
          </div>

          {/* AI Enhancement Info */}
          <div className="bg-blue-50 p-4 rounded-lg border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
            <h4 className="font-medium text-gray-900 mb-2">AI Enhancement Features:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Automatic payment behavior analysis</li>
              <li>• Smart invoice timing recommendations</li>
              <li>• Credit risk assessment</li>
              <li>• Personalized communication templates</li>
            </ul>
          </div>

          <div className="flex justify-end space-x-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="text-white"
              style={{ backgroundColor: '#4F46E5' }}
            >
              Add Client
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
});

AddClientForm.displayName = "AddClientForm";
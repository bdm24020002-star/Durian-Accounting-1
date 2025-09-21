import { useState, useRef } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card, CardContent } from "../ui/card";
import { Upload, FileText, CheckCircle, Brain } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface UploadReceiptFormProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (expense: any) => void;
}

export function UploadReceiptForm({ isOpen, onClose, onUpload }: UploadReceiptFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      simulateAIProcessing(selectedFile);
    }
  };

  const simulateAIProcessing = (file: File) => {
    setIsProcessing(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      // Mock AI extracted data based on furniture business
      const mockData = {
        description: file.name.includes('timber') ? 'Premium teak lumber purchase' : 
                    file.name.includes('hardware') ? 'Furniture hardware - hinges and handles' :
                    'Manufacturing equipment maintenance',
        amount: Math.floor(Math.random() * 5000) + 500,
        vendor: file.name.includes('timber') ? 'TimberCraft Suppliers' :
               file.name.includes('hardware') ? 'Premium Hardware Co.' :
               'Industrial Services Ltd.',
        category: file.name.includes('timber') ? 'Raw Materials' :
                 file.name.includes('hardware') ? 'Hardware' :
                 'Equipment Maintenance',
        date: new Date().toISOString().split('T')[0],
        confidence: Math.floor(Math.random() * 15) + 85
      };
      
      setExtractedData(mockData);
      setIsProcessing(false);
      toast.success("Receipt processed successfully! AI extracted data with " + mockData.confidence + "% confidence.");
    }, 2000);
  };

  const handleSubmit = () => {
    if (!extractedData) {
      toast.error("Please upload and process a receipt first");
      return;
    }

    const expense = {
      id: `EXP-${String(Date.now()).slice(-3)}`,
      description: extractedData.description,
      amount: extractedData.amount,
      category: extractedData.category,
      date: extractedData.date,
      vendor: extractedData.vendor,
      aiConfidence: extractedData.confidence,
      receipt: true
    };

    onUpload(expense);
    
    // Reset form
    setFile(null);
    setExtractedData(null);
    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    onClose();
    toast.success("Expense added from receipt!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5" style={{ color: '#4F46E5' }} />
            <span>AI Receipt Processing</span>
          </DialogTitle>
          <DialogDescription>
            Upload a receipt image or PDF and let AI automatically extract expense details.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="hidden"
              id="receipt-upload"
            />
            <label htmlFor="receipt-upload" className="cursor-pointer">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">Upload Receipt</p>
              <p className="text-gray-600">Click to select or drag and drop</p>
              <p className="text-sm text-gray-500 mt-2">Supports JPG, PNG, PDF files</p>
            </label>
          </div>

          {/* File Info */}
          {file && (
            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  {isProcessing && (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2" style={{ borderColor: '#4F46E5' }}></div>
                      <span className="text-sm text-gray-600">Processing...</span>
                    </div>
                  )}
                  {extractedData && (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm text-green-600">Processed</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Extracted Data */}
          {extractedData && (
            <Card className="bg-blue-50 border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Brain className="h-4 w-4" style={{ color: '#4F46E5' }} />
                  <span>AI Extracted Data ({extractedData.confidence}% confidence)</span>
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Description</Label>
                    <Input
                      value={extractedData.description}
                      onChange={(e) => setExtractedData({...extractedData, description: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Amount</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={extractedData.amount}
                      onChange={(e) => setExtractedData({...extractedData, amount: parseFloat(e.target.value)})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Vendor</Label>
                    <Input
                      value={extractedData.vendor}
                      onChange={(e) => setExtractedData({...extractedData, vendor: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Category</Label>
                    <Select value={extractedData.category} onValueChange={(value) => setExtractedData({...extractedData, category: value})}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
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
                  <div>
                    <Label className="text-sm font-medium">Date</Label>
                    <Input
                      type="date"
                      value={extractedData.date}
                      onChange={(e) => setExtractedData({...extractedData, date: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!extractedData}
            style={{ backgroundColor: '#4F46E5' }}
          >
            Add Expense
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
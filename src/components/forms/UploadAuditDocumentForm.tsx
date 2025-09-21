import React, { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Progress } from "../ui/progress";
import { Upload, FileText, CheckCircle, AlertTriangle, X } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface UploadAuditDocumentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (document: any) => void;
}

const documentTypes = [
  "Financial Records",
  "Bank Statements", 
  "Tax Documents",
  "Receipts & Invoices",
  "Legal Documents",
  "Compliance Reports",
  "Other"
];

export const UploadAuditDocumentForm = React.forwardRef<
  HTMLDivElement,
  UploadAuditDocumentFormProps
>(({ isOpen, onClose, onUpload }, ref) => {
  const [formData, setFormData] = useState({
    documentName: "",
    documentType: "",
    description: "",
    file: null as File | null
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileSelect = (file: File) => {
    setFormData(prev => ({ ...prev, file, documentName: file.name }));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.file || !formData.documentType) {
      toast.error("Please select a file and document type");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate processing time
    setTimeout(() => {
      const newDocument = {
        id: `DOC-${Date.now()}`,
        name: formData.documentName,
        type: formData.documentType,
        description: formData.description,
        uploadDate: new Date().toISOString(),
        status: "Processing",
        size: formData.file!.size,
        aiAnalysis: {
          riskLevel: "Low",
          complianceScore: 95,
          findings: Math.floor(Math.random() * 3)
        }
      };

      onUpload(newDocument);
      toast.success("Document uploaded successfully for AI analysis");
      
      // Reset form
      setFormData({
        documentName: "",
        documentType: "",
        description: "",
        file: null
      });
      setIsUploading(false);
      setUploadProgress(0);
      onClose();
    }, 2000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]" ref={ref}>
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Upload className="h-5 w-5" style={{ color: '#4F46E5' }} />
            <span>Upload Audit Document</span>
          </DialogTitle>
          <DialogDescription>
            Upload financial documents for AI-powered compliance analysis and audit assistance.
          </DialogDescription>
        </DialogHeader>

        {!isUploading ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload Area */}
            <div className="space-y-2">
              <Label>Document File</Label>
              <div
                className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                  dragActive 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : formData.file 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                  onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
                />
                
                {formData.file ? (
                  <div className="flex items-center justify-center space-x-3">
                    <FileText className="h-8 w-8 text-green-600" />
                    <div className="text-left">
                      <p className="font-medium text-green-900">{formData.file.name}</p>
                      <p className="text-sm text-green-600">{formatFileSize(formData.file.size)}</p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormData(prev => ({ ...prev, file: null, documentName: "" }));
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-gray-600">Drop your document here or click to browse</p>
                      <p className="text-sm text-gray-500">PDF, DOC, XLS, or image files up to 10MB</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Document Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="documentName">Document Name</Label>
                <Input
                  id="documentName"
                  value={formData.documentName}
                  onChange={(e) => handleInputChange("documentName", e.target.value)}
                  placeholder="Enter document name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="documentType">Document Type</Label>
                <Select onValueChange={(value) => handleInputChange("documentType", value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    {documentTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Add any additional notes about this document..."
                rows={3}
              />
            </div>

            {/* AI Analysis Preview */}
            <div className="bg-blue-50 p-4 rounded-lg border-l-4" style={{ borderLeftColor: '#4F46E5' }}>
              <h4 className="font-medium text-gray-900 mb-2">AI Analysis Will Include:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Compliance risk assessment</li>
                <li>• Data accuracy verification</li>
                <li>• Anomaly detection</li>
                <li>• Regulatory requirement checks</li>
                <li>• Audit trail validation</li>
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
                disabled={!formData.file || !formData.documentType}
              >
                Upload & Analyze
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-6 py-8">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: '#4F46E5' }}></div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Processing Document</h4>
                <p className="text-sm text-gray-600">AI is analyzing your document for compliance and risk factors...</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Upload Progress</span>
                <span className="font-medium">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-medium text-yellow-900">Processing Document</p>
                  <p className="text-sm text-yellow-700">
                    This may take a few moments depending on document size and complexity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
});

UploadAuditDocumentForm.displayName = "UploadAuditDocumentForm";
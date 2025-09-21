import { useState } from "react";
import { Button } from "../ui/button";
import { Search, Download, Upload } from "lucide-react";
import { ComplianceCards } from "./ComplianceCards";
import { RiskTable } from "./RiskTable";
import { ScanSummary } from "./ScanSummary";
import { UploadAuditDocumentForm } from "../forms/UploadAuditDocumentForm";

export function AuditAssistant() {
  const [isUploadDocumentOpen, setIsUploadDocumentOpen] = useState(false);

  const handleDocumentUpload = (document: any) => {
    // Handle the uploaded document
    console.log("Document uploaded:", document);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9FAFB' }}>
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Audit Assistant</h1>
            <p className="text-gray-600 mb-6">
              Scan your cloud configurations and invoice logs for compliance risks.
            </p>
            
            <div className="flex space-x-3 mb-8">
              <Button 
                className="text-white hover:opacity-90 flex items-center space-x-2"
                style={{ backgroundColor: '#4F46E5' }}
                size="lg"
              >
                <Search className="h-5 w-5" />
                <span>Run Compliance Scan</span>
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="flex items-center space-x-2"
                onClick={() => setIsUploadDocumentOpen(true)}
              >
                <Upload className="h-5 w-5" />
                <span>Upload Document</span>
              </Button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Content - Takes 3 columns */}
            <div className="lg:col-span-3 space-y-8">
              {/* Compliance Cards */}
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Compliance Overview</h2>
                <ComplianceCards />
              </div>

              {/* Risk Table */}
              <RiskTable />
              
              {/* Download Button */}
              <div className="flex justify-start">
                <Button 
                  variant="outline" 
                  className="flex items-center space-x-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Full Audit Report (PDF)</span>
                </Button>
              </div>
            </div>

            {/* Right Sidebar - Takes 1 column */}
            <div className="lg:col-span-1">
              <ScanSummary />
            </div>
          </div>
          
          {/* Upload Document Form */}
          <UploadAuditDocumentForm
            isOpen={isUploadDocumentOpen}
            onClose={() => setIsUploadDocumentOpen(false)}
            onUpload={handleDocumentUpload}
          />
        </div>
      </main>
    </div>
  );
}
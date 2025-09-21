import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Calendar, AlertTriangle } from "lucide-react";

export function ScanSummary() {
  return (
    <Card className="bg-white shadow-sm border-0 rounded-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-gray-600" />
          <span className="text-gray-900">Latest Scan Summary</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-600 mb-1">Last Scan</p>
            <p className="font-semibold text-gray-900">Jan 16, 2024 at 2:34 PM</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Issues Found</p>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="font-semibold text-gray-900">9 Issues</span>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-3 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">High Risk</span>
              <span className="font-semibold text-red-600">2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Medium Risk</span>
              <span className="font-semibold text-yellow-600">5</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Low Risk</span>
              <span className="font-semibold text-green-600">2</span>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-3">
            <p className="text-sm text-gray-600 mb-2">Coverage</p>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">GDPR</span>
                <span className="text-gray-900">87%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">HIPAA</span>
                <span className="text-gray-900">92%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">ISO 27001</span>
                <span className="text-gray-900">95%</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
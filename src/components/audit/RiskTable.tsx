import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

interface RiskItem {
  riskId: string;
  standard: string;
  description: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  recommendation: string;
}

function getRiskBadge(level: string) {
  switch (level) {
    case 'High':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High</Badge>;
    case 'Medium':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium</Badge>;
    case 'Low':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Low</Badge>;
    default:
      return <Badge variant="secondary">{level}</Badge>;
  }
}

const mockRiskData: RiskItem[] = [
  {
    riskId: "GDPR-001",
    standard: "GDPR",
    description: "Customer consent records not properly maintained for invoice data processing",
    riskLevel: "High",
    recommendation: "Implement consent management system and update privacy policies"
  },
  {
    riskId: "GDPR-002", 
    standard: "GDPR",
    description: "Data retention period exceeds necessary business requirements",
    riskLevel: "High",
    recommendation: "Establish automated data deletion policies after 7 years"
  },
  {
    riskId: "HIPAA-001",
    standard: "HIPAA", 
    description: "Invoice transmission lacks end-to-end encryption for patient billing",
    riskLevel: "Medium",
    recommendation: "Enable TLS 1.3 encryption for all healthcare client communications"
  },
  {
    riskId: "HIPAA-002",
    standard: "HIPAA",
    description: "Access logs not maintained for PHI-containing invoice records",
    riskLevel: "Medium",
    recommendation: "Implement comprehensive audit logging for healthcare data access"
  },
  {
    riskId: "ISO-001",
    standard: "ISO 27001",
    description: "Incident response procedures lack specific timeline requirements",
    riskLevel: "Low", 
    recommendation: "Define 24-hour incident response SLA and escalation procedures"
  },
  {
    riskId: "ISO-002",
    standard: "ISO 27001",
    description: "Security assessment schedule needs quarterly review cadence",
    riskLevel: "Low",
    recommendation: "Schedule quarterly penetration testing and vulnerability assessments"
  }
];

export function RiskTable() {
  return (
    <div className="bg-white rounded-lg shadow-sm border-0">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Detailed Risk Analysis</h2>
      </div>
      
      <Table>
        <TableHeader>
          <TableRow className="border-gray-200">
            <TableHead className="text-gray-600 font-medium">Risk ID</TableHead>
            <TableHead className="text-gray-600 font-medium">Standard</TableHead>
            <TableHead className="text-gray-600 font-medium">Description</TableHead>
            <TableHead className="text-gray-600 font-medium">Risk Level</TableHead>
            <TableHead className="text-gray-600 font-medium">Recommendation</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockRiskData.map((risk) => (
            <TableRow key={risk.riskId} className="border-gray-200 hover:bg-gray-50">
              <TableCell className="font-medium text-gray-900">{risk.riskId}</TableCell>
              <TableCell className="text-gray-700">{risk.standard}</TableCell>
              <TableCell className="text-gray-700 max-w-md">{risk.description}</TableCell>
              <TableCell>{getRiskBadge(risk.riskLevel)}</TableCell>
              <TableCell className="text-gray-700 max-w-md">{risk.recommendation}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
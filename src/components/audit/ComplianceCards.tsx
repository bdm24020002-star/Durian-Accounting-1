import { Lock, Shield, Globe } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

interface ComplianceCard {
  standard: string;
  icon: React.ComponentType<{ className?: string }>;
  riskLevel: 'High' | 'Medium' | 'Low';
  explanation: string;
}

function getRiskBadge(level: string) {
  switch (level) {
    case 'High':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High Risk</Badge>;
    case 'Medium':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium Risk</Badge>;
    case 'Low':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Low Risk</Badge>;
    default:
      return <Badge variant="secondary">{level}</Badge>;
  }
}

function ComplianceCardItem({ standard, icon: Icon, riskLevel, explanation }: ComplianceCard) {
  return (
    <Card className="bg-white shadow-sm border-0 rounded-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon className="h-6 w-6 text-gray-600" />
            <h3 className="font-semibold text-gray-900">{standard}</h3>
          </div>
          {getRiskBadge(riskLevel)}
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">{explanation}</p>
      </CardContent>
    </Card>
  );
}

export function ComplianceCards() {
  const complianceData: ComplianceCard[] = [
    {
      standard: "HIPAA",
      icon: Lock,
      riskLevel: "Medium",
      explanation: "Your invoice processing system handles some patient billing information. We found 3 areas where additional encryption and access controls could strengthen HIPAA compliance, particularly in data transmission and storage protocols."
    },
    {
      standard: "GDPR", 
      icon: Shield,
      riskLevel: "High",
      explanation: "Several data processing activities lack proper consent mechanisms and data subject rights implementation. Your customer data retention policies need updates, and we identified 5 instances where personal data flows aren't adequately documented."
    },
    {
      standard: "ISO 27001",
      icon: Globe,
      riskLevel: "Low",
      explanation: "Your information security management system shows strong alignment with ISO 27001 standards. Minor improvements needed in incident response documentation and periodic security assessments to maintain full compliance."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {complianceData.map((item) => (
        <ComplianceCardItem key={item.standard} {...item} />
      ))}
    </div>
  );
}
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { 
  X, 
  Calendar, 
  User, 
  FileText, 
  Download, 
  Printer, 
  Share2,
  Phone,
  Mail,
  PawPrint,
  Scale,
  Hash,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  ExternalLink,
  Copy,
  FileImage
} from "lucide-react";
import { HealthReport } from "@/redux/types/healthtype";

interface HealthReportDetailsModalProps {
  report: HealthReport;
  onClose: () => void;
}

const HealthReportDetailsModal: React.FC<HealthReportDetailsModalProps> = ({ report, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "Invalid Date";
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "PENDING":
        return {
          text: "Pending Certification",
          icon: <AlertCircle className="w-5 h-5" />,
          color: "text-amber-600",
          bgColor: "bg-amber-50",
          borderColor: "border-amber-200",
          gradient: "from-amber-100 to-amber-50"
        };
      case "APPROVED":
        return {
          text: "Approved",
          icon: <CheckCircle className="w-5 h-5" />,
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          borderColor: "border-emerald-200",
          gradient: "from-emerald-100 to-emerald-50"
        };
      case "COMPLETED":
        return {
          text: "Completed",
          icon: <CheckCircle className="w-5 h-5" />,
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          borderColor: "border-blue-200",
          gradient: "from-blue-100 to-blue-50"
        };
      default:
        return {
          text: status,
          icon: <FileText className="w-5 h-5" />,
          color: "text-gray-600",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-200",
          gradient: "from-gray-100 to-gray-50"
        };
    }
  };

  const getReportTypeConfig = (type: string) => {
    switch (type.toLowerCase()) {
      case "vaccination":
        return {
          icon: "💉",
          label: "Vaccination Report",
          color: "text-blue-600",
          bgColor: "from-blue-500/10 to-blue-500/5",
          iconBg: "bg-blue-100"
        };
      case "checkup":
        return {
          icon: "🩺",
          label: "Medical Checkup",
          color: "text-emerald-600",
          bgColor: "from-emerald-500/10 to-emerald-500/5",
          iconBg: "bg-emerald-100"
        };
      case "surgery":
        return {
          icon: "🔪",
          label: "Surgery Report",
          color: "text-rose-600",
          bgColor: "from-rose-500/10 to-rose-500/5",
          iconBg: "bg-rose-100"
        };
      default:
        return {
          icon: "📋",
          label: "Health Report",
          color: "text-gray-600",
          bgColor: "from-gray-500/10 to-gray-500/5",
          iconBg: "bg-gray-100"
        };
    }
  };

  const statusConfig = getStatusConfig(report.status);
  const reportTypeConfig = getReportTypeConfig(report.reportType);

  const handleCopyId = () => {
    navigator.clipboard.writeText(report.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    window.open(report.file.url, '_blank');
  };

  const handlePrint = () => {
    const printWindow = window.open(report.file.url, '_blank');
    if (printWindow) {
      printWindow.onload = function() {
        printWindow.print();
      };
    }
  };

  const InfoCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
    <div className="flex items-center gap-3 p-3 bg-linear-to-r from-gray-50 to-gray-100/50 rounded-xl border border-gray-200/50 hover:border-gray-300 transition-colors">
      <div className="p-2 bg-white rounded-lg shadow-sm">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl shadow-black/10 flex flex-col animate-in slide-in-from-bottom-10 duration-300">
        {/* Header */}
        <div className="relative p-8 border-b border-gray-200/50 bg-linear-to-r from-white to-gray-50">
          <div className="absolute right-6 top-6">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:rotate-90"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-2xl ${reportTypeConfig.iconBg} flex items-center justify-center text-3xl shadow-lg`}>
                  {reportTypeConfig.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{reportTypeConfig.label}</h1>
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${statusConfig.bgColor} border ${statusConfig.borderColor} backdrop-blur-sm`}>
                      {statusConfig.icon}
                      <span className={`text-sm font-semibold ${statusConfig.color}`}>
                        {statusConfig.text}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">{formatDate(report.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Updated: {formatDate(report.updatedAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-3">
              <button
                onClick={handleDownload}
                className="px-5 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group"
              >
                <Download className="w-4 h-4 group-hover:animate-bounce" />
                <span className="font-semibold">Download PDF</span>
              </button>
              <div className="text-xs text-gray-500 text-right">
                Click to view full report
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Report Notes Section */}
              <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200/50 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Report Notes</h2>
                      <p className="text-sm text-gray-500">Detailed observations and findings</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    Added by {report.veterinarian.name}
                  </div>
                </div>
                <div className="bg-linear-to-br from-gray-50 to-gray-100/30 rounded-xl p-5 border border-gray-200/50">
                  {report.note ? (
                    <div className="space-y-4">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">{report.note}</p>
                      <div className="pt-4 border-t border-gray-200/50 flex items-center justify-between text-sm text-gray-500">
                        <span>Character count: {report.note.length}</span>
                        <span>Last updated: {formatDate(report.updatedAt)}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-400 font-medium">No notes provided for this report</p>
                      <p className="text-gray-300 text-sm mt-1">The veterinarian didn't add any additional notes</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Animal Information */}
              <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200/50 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-100 rounded-xl">
                      <PawPrint className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Animal Information</h2>
                      <p className="text-sm text-gray-500">Patient details and characteristics</p>
                    </div>
                  </div>
                  {report.animal.imageUrl && (
                    <div className="relative">
                      <img 
                        src={report.animal.imageUrl} 
                        alt={report.animal.name}
                        className="w-20 h-20 rounded-xl object-cover border-4 border-white shadow-lg"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                        <PawPrint className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InfoCard 
                    icon={<User className="w-4 h-4 text-gray-600" />}
                    label="Animal Name"
                    value={report.animal.name}
                  />
                  <InfoCard 
                    icon={<PawPrint className="w-4 h-4 text-gray-600" />}
                    label="Breed"
                    value={report.animal.breed}
                  />
                  <InfoCard 
                    icon={<FileText className="w-4 h-4 text-gray-600" />}
                    label="Species"
                    value={report.animal.species}
                  />
                  <InfoCard 
                    icon={<User className="w-4 h-4 text-gray-600" />}
                    label="Gender"
                    value={report.animal.gender}
                  />
                  <InfoCard 
                    icon={<Hash className="w-4 h-4 text-gray-600" />}
                    label="Age"
                    value={`${report.animal.age} years`}
                  />
                  <InfoCard 
                    icon={<Scale className="w-4 h-4 text-gray-600" />}
                    label="Weight"
                    value={`${report.animal.weight} kg`}
                  />
                  <InfoCard 
                    icon="🎨"
                    label="Color"
                    value={report.animal.color || "Not specified"}
                  />
                  <InfoCard 
                    icon="🏠"
                    label="Shelter"
                    value={report.animal.shelter || "Not specified"}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Veterinarian Information */}
              <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200/50 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Veterinarian</h2>
                    <p className="text-sm text-gray-500">Report prepared by</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-linear-to-r from-purple-50 to-purple-100/30 rounded-xl border border-purple-200/50">
                    <p className="text-sm text-purple-600 font-semibold mb-1">Dr. {report.veterinarian.name}</p>
                    <p className="text-xs text-gray-600">Licensed Veterinarian</p>
                  </div>
                  
                  <div className="space-y-3">
                    <a 
                      href={`mailto:${report.veterinarian.email}`}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors group"
                    >
                      <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                        <Mail className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm font-medium text-gray-900">{report.veterinarian.email}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                    </a>
                    
                    <a 
                      href={`tel:${report.veterinarian.phone}`}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors group"
                    >
                      <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                        <Phone className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-sm font-medium text-gray-900">{report.veterinarian.phone}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200/50 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <button 
                    onClick={handleDownload}
                    className="w-full p-4 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/20 rounded-lg">
                        <Download className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Download Report</p>
                        <p className="text-xs opacity-90">PDF Format</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <button 
                    onClick={handlePrint}
                    className="w-full p-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all hover:border-gray-400 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-gray-200">
                        <Printer className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Print Copy</p>
                        <p className="text-xs text-gray-500">Physical document</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                  </button>
                  
                  <button className="w-full p-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all hover:border-gray-400 flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-gray-200">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Share Report</p>
                        <p className="text-xs text-gray-500">With others</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Report Metadata */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200/50 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Report Details</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-linear-to-r from-gray-50 to-gray-100/30 rounded-xl">
                    <div className="flex items-center gap-3">
                      <FileImage className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">File ID</p>
                        <p className="text-sm font-mono text-gray-900">{report.file.id.substring(0, 12)}...</p>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyId}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      title={copied ? "Copied!" : "Copy ID"}
                    >
                      <Copy className={`w-4 h-4 ${copied ? 'text-green-500' : 'text-gray-400'}`} />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-linear-to-r from-blue-50 to-blue-100/30 rounded-xl border border-blue-200/50">
                      <p className="text-xs text-blue-600 font-semibold">Created</p>
                      <p className="text-sm font-medium text-gray-900">{formatDate(report.createdAt)}</p>
                    </div>
                    <div className="p-3 bg-linear-to-r from-emerald-50 to-emerald-100/30 rounded-xl border border-emerald-200/50">
                      <p className="text-xs text-emerald-600 font-semibold">Updated</p>
                      <p className="text-sm font-medium text-gray-900">{formatDate(report.updatedAt)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200/50 bg-linear-to-r from-white to-gray-50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              Report generated by Dr. {report.veterinarian.name} • ID: {report.id.substring(0, 8)}...
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all hover:border-gray-400 font-medium"
              >
                Close Window
              </button>
              <button
                onClick={handleDownload}
                className="px-5 py-2.5 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Full Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthReportDetailsModal;
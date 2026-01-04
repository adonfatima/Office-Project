import React, { useState } from 'react';
import { FileText, CheckCircle, Clock, Flag, Upload, X, File } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  count: string;
  bgColor: string;
  iconColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, count, bgColor, iconColor }) => {
  return (
    <div className="bg-white w-full rounded-lg border border-gray-200 p-6 flex flex-col">
      <div className={`w-10 h-10 rounded-full ${bgColor} flex items-center justify-center mb-4`}>
        <div className={iconColor}>{icon}</div>
      </div>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="text-3xl font-semibold text-gray-900">{count}</div>
    </div>
  );
};

const HealthReportManagement: React.FC = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [animalName, setAnimalName] = useState('');
  const [reportType, setReportType] = useState('');
  const [notes, setNotes] = useState('');

  const stats = [
    {
      icon: <FileText className="w-5 h-5" />,
      label: 'Total Reports',
      count: '50',
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      label: 'Approved',
      count: '10',
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: 'Pending Review',
      count: '03',
      bgColor: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
    {
      icon: <Flag className="w-5 h-5" />,
      label: 'Flagged',
      count: '02',
      bgColor: 'bg-red-100',
      iconColor: 'text-red-600'
    }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log({
      animalName,
      reportType,
      notes,
      file: selectedFile
    });
    // Reset form and close dialog
    setAnimalName('');
    setReportType('');
    setNotes('');
    setSelectedFile(null);
    setIsDialogOpen(false);
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    setAnimalName('');
    setReportType('');
    setNotes('');
    setSelectedFile(null);
  };

  return (
    <div className="w-full bg-gray-50">
      {/* Header */}
      <div className=" mb-8">
        <div className="w-full mx-aut">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-semibold text-gray-900">
                Health Report Management
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                View and manage health documentation
              </p>
            </div>
            <button
              onClick={() => setIsDialogOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
            >
              <Upload className="w-4 h-4" />
              Upload Report
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="w-full mx-auto mb-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              label={stat.label}
              count={stat.count}
              bgColor={stat.bgColor}
              iconColor={stat.iconColor}
            />
          ))}
        </div>
      </div>

      {/* Upload Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Dialog Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Upload Health Report</h2>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Dialog Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Animal Name */}
              <div>
                <label htmlFor="animalName" className="block text-sm font-medium text-gray-700 mb-1">
                  Animal Name *
                </label>
                <input
                  type="text"
                  id="animalName"
                  value={animalName}
                  onChange={(e) => setAnimalName(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter animal name"
                />
              </div>

              {/* Report Type */}
              <div>
                <label htmlFor="reportType" className="block text-sm font-medium text-gray-700 mb-1">
                  Report Type *
                </label>
                <select
                  id="reportType"
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select report type</option>
                  <option value="health-check">Health Check</option>
                  <option value="vaccination">Vaccination Record</option>
                  <option value="medical-exam">Medical Examination</option>
                  <option value="lab-results">Lab Results</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload Document *
                </label>
                <div className="mt-1">
                  <label
                    htmlFor="file-upload"
                    className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 transition-colors"
                  >
                    <div className="text-center">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      {selectedFile ? (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <File className="w-4 h-4" />
                          <span>{selectedFile.name}</span>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm text-gray-600">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PDF, DOC, DOCX or images (max 10MB)
                          </p>
                        </>
                      )}
                    </div>
                    <input
                      id="file-upload"
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      required
                    />
                  </label>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Add any additional notes or comments..."
                />
              </div>

              {/* Dialog Actions */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full sm:w-auto px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Upload Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthReportManagement;
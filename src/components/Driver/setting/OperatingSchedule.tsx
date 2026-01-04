import React from "react";
import { Clock } from "lucide-react";

interface OperatingScheduleProps {
  formData: {
    startTime: string;
    endTime: string;
    workingDays: string;
  };
  isSaving: boolean;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onSave: () => void;
  onCancel: () => void;
}

const OperatingSchedule: React.FC<OperatingScheduleProps> = ({
  formData,
  isSaving,
  onInputChange,
  onSave,
  onCancel,
}) => {
  return (
    <section className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
      <h2 className="text-lg font-semibold mb-6 text-gray-900">
        Operating Schedule
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Time <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              name="startTime"
              value={formData.startTime}
              onChange={onInputChange}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
              placeholder="09:00 AM"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Time <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              name="endTime"
              value={formData.endTime}
              onChange={onInputChange}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
              placeholder="05:00 PM"
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Working Days <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="workingDays"
          value={formData.workingDays}
          onChange={onInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          placeholder="Monday, Tuesday, Wednesday, Thursday, Friday"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter days separated by commas
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          disabled={isSaving}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onSave}
          className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </section>
  );
};

export default OperatingSchedule;

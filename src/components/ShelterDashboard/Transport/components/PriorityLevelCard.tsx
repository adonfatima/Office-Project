import React from "react";

interface Props {
  formData: any;
  handleInputChange: (e: React.ChangeEvent<any>) => void;
  isSubmitting: boolean;
  getPriorityColor: (priority: string) => string;
}

const PriorityLevelCard: React.FC<Props> = ({
  formData,
  handleInputChange,
  isSubmitting,
  getPriorityColor,
}) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
            <div className="text-orange-600">!</div>
          </div>
          <h2 className="text-sm font-semibold text-gray-900">
            Priority Level
          </h2>
        </div>
      </div>

      <div className="p-5 grid grid-cols-2 gap-3">
        {(["LOW", "MEDIUM", "HIGH"] as const).map((priority) => (
          <label key={priority} className="cursor-pointer">
            <input
              type="radio"
              name="priorityLevel"
              value={priority}
              checked={formData.priorityLevel === priority}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className="sr-only peer"
            />
            <div
              className={`p-3 rounded-lg border text-center transition-all ${
                formData.priorityLevel === priority
                  ? `${getPriorityColor(
                      priority
                    )} ring-2 ring-offset-1 ring-blue-500 shadow-sm`
                  : "bg-gray-50 text-gray-500 border-gray-300 hover:bg-gray-100 hover:border-gray-400"
              }`}
            >
              <span className="text-xs font-semibold">{priority}</span>
            </div>
          </label>
        ))}
      </div>
    </section>
  );
};

export default PriorityLevelCard;

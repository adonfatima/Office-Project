import React from "react";

interface Props {
  formData: any;
  handleInputChange: (e: React.ChangeEvent<any>) => void;
  isSubmitting: boolean;
}

const TransportNotesCard: React.FC<Props> = ({
  formData,
  handleInputChange,
  isSubmitting,
}) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
        <h2 className="text-sm font-semibold text-gray-900">Transport Notes</h2>
      </div>
      <div className="p-5">
        <label
          htmlFor="transportNote"
          className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3"
        >
          Special Instructions <span className="text-red-500">*</span>
        </label>
        <textarea
          id="transportNote"
          name="transportNote"
          placeholder="Enter special handling instructions, medication schedule, behavioral notes, or any other important information for the driver..."
          value={formData.transportNote}
          onChange={handleInputChange}
          required
          disabled={isSubmitting}
          rows={6}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none disabled:opacity-50"
        />
        <p className="text-xs text-gray-500 mt-2">
          Include any special requirements for handling, feeding, or medication.
        </p>
      </div>
    </section>
  );
};

export default TransportNotesCard;

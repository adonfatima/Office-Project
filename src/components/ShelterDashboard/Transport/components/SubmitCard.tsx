import React from "react";
import { CheckCircle, Loader2, Shield } from "lucide-react";

interface Props {
  isSubmitting: boolean;
  onClose: () => void;
}

const SubmitCard: React.FC<Props> = ({ isSubmitting, onClose }) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-4">
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-900">
              Create Transport
            </h2>
            <p className="text-xs text-gray-500">Review and submit request</p>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 rounded-lg border border-gray-200 font-medium flex items-center justify-center gap-2 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Creating
                Transport...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" /> Create Request
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-full py-2 bg-white border border-gray-200 font-medium rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel Request
          </button>
        </div>
        <div>
          <div className="text-xs text-gray-400 pt-3 border-t border-gray-200">
            <p className="flex items-center gap-1">
              <Shield className="w-3 h-3" /> Your data is secure and encrypted
            </p>
            <p className="mt-1">
              All information will be shared only with assigned personnel
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubmitCard;

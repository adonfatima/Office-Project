import React from 'react';
import { useTriggerSettlementMutation } from "@/redux/features/adminPayment/adminPaymentApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const SuperPayment: React.FC = () => {
  const [triggerSettlement, { isLoading }] = useTriggerSettlementMutation();

  const handleSettlement = async () => {
    try {
      await triggerSettlement().unwrap();
      toast.success("Settlement triggered successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to trigger settlement");
    }
  };

  return (
    <div className="w-full bg-gray-50 mb-4">
      <div className="w-full mx-auto">
        {/* Header Section */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
            <div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                Payment Management
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Track payments, earnings, and financial analytics.
              </p>
            </div>

            <button
              onClick={handleSettlement}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 disabled:opacity-50 transition-all shadow-sm active:scale-95"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                'Trigger Settlement'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperPayment;

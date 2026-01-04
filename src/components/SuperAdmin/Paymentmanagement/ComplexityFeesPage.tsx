import React, { useState } from "react";
import { toast } from "sonner";
import {
  useGetComplexityFeesQuery,
  useUpdateComplexityFeeMutation,
} from "@/redux/features/adminPayment/adminPaymentApi";
import { ComplexityFee, ComplexityType } from "@/redux/types/adminPayment.type";
import { Zap, AlertTriangle, ShieldCheck, Info } from "lucide-react";
import SectionTitle from "@/common/SectionTitle";

const ComplexityFeesPage = () => {
  const { data: feesData, isLoading } = useGetComplexityFeesQuery();
  const [updateFee, { isLoading: isUpdating }] =
    useUpdateComplexityFeeMutation();
  const fees = feesData?.data || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <SectionTitle
        title="Complexity Fees"
        description="Define additional fees added to transports based on animal behavior complexity."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {fees.map((fee, index) => (
          <FeeCard
            key={fee.id}
            fee={fee}
            level={index + 1}
            updateFee={updateFee}
            isUpdating={isUpdating}
          />
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start gap-4">
        <div className="p-2 bg-white rounded-lg shadow-sm">
          <Info className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Fee Calculation Note</h4>
          <p className="text-sm text-blue-700 leading-relaxed max-w-2xl">
            These fees are applied automatically during the booking process when a shelter selects the animal's complexity level.
            Base amounts are per-animal, while the Flat Fee applies once if multiple animals are booked in the same transport.
          </p>
        </div>
      </div>
    </div>
  );
};

// Sub-component for individual fee card
const FeeCard = ({
  fee,
  level,
  updateFee,
  isUpdating,
}: {
  fee: ComplexityFee;
  level: number;
  updateFee: any;
  isUpdating: boolean;
}) => {
  const [amount, setAmount] = useState(fee.amount);
  const [flatFee, setFlatFee] = useState(fee.multiAnimalFlatFee);
  const [hasChanges, setHasChanges] = useState(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(e.target.value));
    setHasChanges(true);
  };

  const handleFlatFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFlatFee(Number(e.target.value));
    setHasChanges(true);
  };

  const handleSave = async () => {
    try {
      await updateFee({
        type: fee.type,
        data: {
          amount: amount,
          multiAnimalFlatFee: flatFee,
        },
      }).unwrap();
      toast.success(`Updated ${fee.type} fees`);
      setHasChanges(false);
    } catch (error) {
      toast.error(`Failed to update ${fee.type} fees`);
    }
  };

  const getIcon = (type: ComplexityType) => {
    switch (type) {
      case ComplexityType.STANDARD:
        return <ShieldCheck className="w-6 h-6 text-green-600" />;
      case ComplexityType.DIFFICULT:
        return <AlertTriangle className="w-6 h-6 text-yellow-600" />;
      case ComplexityType.DANGEROUS:
        return <Zap className="w-6 h-6 text-red-600" />;
      default:
        return <Info className="w-6 h-6 text-blue-600" />;
    }
  };

  const getBadgeColor = (type: ComplexityType) => {
    switch (type) {
      case ComplexityType.STANDARD:
        return "bg-green-50 text-green-700 border-green-100";
      case ComplexityType.DIFFICULT:
        return "bg-yellow-50 text-yellow-700 border-yellow-100";
      case ComplexityType.DANGEROUS:
        return "bg-red-50 text-red-700 border-red-100";
      default:
        return "bg-blue-50 text-blue-700 border-blue-100";
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
      <div className="p-6 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${getBadgeColor(fee.type).split(' ')[0]}`}>
            {getIcon(fee.type)}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg leading-none mb-1 capitalize">
              {fee.type.toLowerCase()}
            </h3>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getBadgeColor(fee.type)}`}>
              Level {level}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
            Base Amount
          </label>
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-blue-600 transition-colors">
              $
            </span>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={handleAmountChange}
              className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-transparent text-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all outline-none font-medium text-base"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
            Multi-Animal Flat Fee
          </label>
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold group-focus-within:text-blue-600 transition-colors">
              $
            </span>
            <input
              type="number"
              step="0.01"
              value={flatFee}
              onChange={handleFlatFeeChange}
              className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-transparent text-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all outline-none font-medium text-base"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={handleSave}
            disabled={!hasChanges || isUpdating}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all shadow-sm active:scale-[0.98] ${hasChanges
              ? "bg-gray-900 text-white hover:bg-black shadow-lg"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
          >
            {isUpdating ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Updating...
              </span>
            ) : "Update Pricing"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComplexityFeesPage;

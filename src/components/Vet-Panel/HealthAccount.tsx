import React, { useState } from "react";
import { X } from "lucide-react";
import img from "@/assets/side4.png";

// ----------------- Transaction Details Dialog -----------------
interface TransactionDetailsProps {
  onClose?: () => void;
  payoutId?: string;
  date?: string;
  notes?: string;
  amount?: string;
  status?: string;
}

const TransactionDetails: React.FC<TransactionDetailsProps> = ({
  onClose,
  payoutId = "PYT-001",
  date = "2025-10-22",
  notes = "Payment for Max's transport",
  amount = "$250.00",
  status = "Pending",
}) => {
  return (
    <div className="w-full max-w-lg">
      <div className="bg-white rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between p-4 md:p-6 border-b border-gray-200">
          <div className="flex-1">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
              Transaction Details
            </h2>
            <p className="text-xs md:text-sm text-gray-600">
              Complete information about this transaction
            </p>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1 ml-4 hover:bg-gray-100 rounded-full focus:ring-2 focus:ring-gray-300 transition"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4 md:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Payout ID */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Payout ID
              </p>
              <div className="p-3 bg-gray-50 rounded-lg border text-gray-900">
                {payoutId}
              </div>
            </div>

            {/* Date */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Date</p>
              <div className="p-3 bg-gray-50 rounded-lg border text-gray-900">
                {date}
              </div>
            </div>
          </div>

          {/* Notes + Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Notes</p>
              <div className="p-3 bg-gray-50 rounded-lg border text-gray-900">
                {notes}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Amount</p>
              <div className="p-3 bg-gray-50 rounded-lg border font-semibold text-gray-900">
                {amount}
              </div>
            </div>
          </div>

          {/* Status */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Status</p>
            <div className="p-3 bg-gray-50 rounded-lg border">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  status === "Pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : status === "Completed"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {status}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row gap-3 p-4 md:p-6 border-t bg-gray-50">
          {onClose && (
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 text-sm bg-white border rounded-lg hover:bg-gray-100"
            >
              Close
            </button>
          )}
          <button className="w-full sm:flex-1 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Download Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------- Add Payment Method -----------------
interface AddPaymentMethodProps {
  onClose: () => void;
  onContinue: () => void;
}

const AddPaymentMethod: React.FC<AddPaymentMethodProps> = ({
  onClose,
  onContinue,
}) => {
  const [selectedMethod, setSelectedMethod] = useState("stripe");

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between p-4 md:p-6 border-b">
          <h2 className="text-lg md:text-xl font-semibold">
            Add Payment Method
          </h2>
          <button
            className="hover:bg-gray-100 rounded-full p-1"
            onClick={onClose}
          >
            <X className="w-5 text-gray-600" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                value="stripe"
                checked={selectedMethod === "stripe"}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm font-medium">Stripe Pay</span>
            </div>
            <span className="text-blue-600 font-bold text-lg">Stripe</span>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 p-4 border-t">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-3 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={onContinue}
            className="w-full bg-blue-600 text-white rounded-lg py-3 hover:bg-blue-700"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------- Confirm Dialog -----------------
const ConfirmDialog = ({ onClose }: { onClose: () => void }) => (
  <div className="fixed inset-0 z-50 bg-black/40 p-4 flex items-start sm:items-center justify-center overflow-y-auto">
    <div className="my-4 sm:my-0">
      <TransactionDetails onClose={onClose} />
    </div>
  </div>
);

// ----------------- Main Component -----------------
const PaymentAccount = () => {
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [distance, setDistance] = useState("Last 1 Week");

  return (
    <div className="w-full bg-gray-50 mt-4">
      <div className="w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <div>
              <h1 className="text-[24px] md:text-2xl font-bold text-gray-900">
                Health Reports Overview
              </h1>
              <p className="text-sm text-gray-600">
                Review and manage animal health certifications.
              </p>
            </div>

            <div className="flex items-center gap-2 border bg-white rounded-lg px-3 py-2 cursor-pointer">
              <img src={img} alt="location" className="w-5 h-5" />
              <select
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="bg-transparent outline-none"
              >
                <option>Last 1 Week</option>
                <option>Last 1 Month</option>
                <option>Last 6 Month</option>
                <option>Last 1 Year</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      {isAddPaymentOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 p-4 flex items-center justify-center">
          <AddPaymentMethod
            onClose={() => setIsAddPaymentOpen(false)}
            onContinue={() => {
              setIsAddPaymentOpen(false);
              setIsConfirmOpen(true);
            }}
          />
        </div>
      )}

      {isConfirmOpen && (
        <ConfirmDialog onClose={() => setIsConfirmOpen(false)} />
      )}
    </div>
  );
};

export default PaymentAccount;

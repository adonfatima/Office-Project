import React from "react";
import { AlertCircle } from "lucide-react";
import { useDeleteVetMutation } from "@/redux/features/vet/vetApi";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { toast } from "sonner";

interface SuspendProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const Suspend: React.FC<SuspendProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const { selectedVet } = useAppSelector((state: any) => state.vets);
  const [deleteVet, { isLoading }] = useDeleteVetMutation();

  if (!isOpen || !selectedVet) return null;

  const handleConfirm = async () => {
    try {
      await deleteVet(selectedVet.id).unwrap();
      toast.success("Vet profile deleted successfully");
      onConfirm();
      onClose();
    } catch (error: any) {
      console.error("Failed to delete vet:", error);
      toast.error(error?.data?.message || "Failed to delete vet profile");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 p-3 sm:p-4">
      <div className="bg-white rounded-lg w-full max-w-md shadow-2xl">
        {/* Content */}
        <div className="p-6">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">
            Delete Vet Profile
          </h2>

          {/* Message */}
          <p className="text-sm text-gray-600 text-center mb-6">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-gray-900">{selectedVet.name}</span>?
            This action cannot be undone and will permanently remove all vet data.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium text-sm cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Deleting...
                </>
              ) : (
                "Confirm Delete"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suspend;
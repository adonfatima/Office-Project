import React from "react";
import { Shield, Phone } from "lucide-react";
import type { Vet } from "@/redux/types/selActiveTableTypes";

interface Props {
  vets: Vet[];
  formData: any;
  handleInputChange: (e: React.ChangeEvent<any>) => void;
  selectedVet: Vet | null;
  isSubmitting: boolean;
  getVetClearanceColor: (type: string) => string;
}

const VetClearanceCard: React.FC<Props> = ({
  vets,
  formData,
  handleInputChange,
  selectedVet,
  isSubmitting,
  getVetClearanceColor,
}) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
            <Shield className="w-4 h-4 text-purple-600" />
          </div>
          <h2 className="text-sm font-semibold text-gray-900">
            Veterinary Clearance
          </h2>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3">
            Clearance Type
          </p>
          <div className="grid grid-cols-2 gap-3">
            {(["No", "Health", "Vaccination", "Both"] as const).map((type) => (
              <label key={type} className="cursor-pointer">
                <input
                  type="radio"
                  name="vetClearanceType"
                  value={type}
                  checked={formData.vetClearanceType === type}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className="sr-only peer"
                />
                <div
                  className={`p-3 text-center rounded-lg border transition-all ${
                    formData.vetClearanceType === type
                      ? `${getVetClearanceColor(
                          type
                        )} ring-2 ring-offset-1 ring-blue-500 shadow-sm`
                      : "bg-gray-50 text-gray-500 border-gray-300 hover:bg-gray-100 hover:border-gray-400"
                  }`}
                >
                  <p className="text-xs font-semibold">{type}</p>
                  {type === "No" && (
                    <p className="text-xs mt-1">Not required</p>
                  )}
                  {type === "Health" && (
                    <p className="text-xs mt-1">Health check</p>
                  )}
                  {type === "Vaccination" && (
                    <p className="text-xs mt-1">Vaccine proof</p>
                  )}
                  {type === "Both" && (
                    <p className="text-xs mt-1">Both required</p>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        {(formData.vetClearanceType === "Health" ||
          formData.vetClearanceType === "Vaccination" ||
          formData.vetClearanceType === "Both") && (
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Select Veterinarian (Optional)
            </label>
            <select
              name="vetId"
              value={formData.vetId || ""}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Select veterinarian...</option>
              {vets.map((vet) => (
                <option key={vet.id} value={vet.id}>
                  {vet.name} - {vet.email}
                </option>
              ))}
            </select>
          </div>
        )}

        {selectedVet && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-green-900">
              {selectedVet.name}
            </p>
            <p className="text-xs text-green-700 mt-0.5">{selectedVet.email}</p>
            {selectedVet.phone && (
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                <Phone className="w-3 h-3" />
                {selectedVet.phone}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default VetClearanceCard;

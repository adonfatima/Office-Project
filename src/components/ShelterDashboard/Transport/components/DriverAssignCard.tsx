import React from "react";
import { User, Phone, Mail, Car } from "lucide-react";
import type { ApprovedDriver } from "@/redux/types/selActiveTableTypes";
import { Driver } from "@/redux/types/selDriverTypes";

interface Props {
  drivers: Driver[];
  formData: any;
  handleInputChange: (e: React.ChangeEvent<any>) => void;
  selectedDriver: ApprovedDriver | null;
  isSubmitting: boolean;
}

const DriverAssignCard: React.FC<Props> = ({
  drivers,
  formData,
  handleInputChange,
  selectedDriver,
  isSubmitting,
}) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
            <User className="w-4 h-4 text-purple-600" />
          </div>
          <h2 className="text-sm font-semibold text-gray-900">Assign Driver</h2>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Select Driver (Optional)
          </label>
          <select
            name="driverId"
            value={formData.driverId || ""}
            onChange={handleInputChange}
            disabled={isSubmitting}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Select a driver (optional)...</option>
            {drivers.map((driver) => (
              <option key={driver.driverId} value={driver.driverId}>
                {driver.userName} - {driver.vehicleType} (
                {driver.vehicleCapacity} seats)
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            {drivers.length} driver{drivers.length !== 1 ? "s" : ""} available
          </p>
        </div>

        {selectedDriver && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-blue-900">
                  {selectedDriver.userName}
                </p>
                <p className="text-xs text-blue-700">
                  {selectedDriver.vehicleType} •{" "}
                  {selectedDriver.yearsOfExperience} years exp.
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-green-600">
                  {selectedDriver.vehicleCapacity} seats
                </span>
                <p className="text-xs text-blue-600">{selectedDriver.state}</p>
              </div>
            </div>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3" />
                {selectedDriver.userPhone}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                {selectedDriver.userEmail}
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-3 h-3" />
                Available: {selectedDriver.startTime} - {selectedDriver.endTime}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DriverAssignCard;

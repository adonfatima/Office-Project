import React from "react";
import { MapPin, Home, Calendar } from "lucide-react";
import PlaceAutocomplete from "./PlaceAutocomplete";

/* eslint-disable @typescript-eslint/no-explicit-any */
interface Props {
  formData: any;
  handleInputChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  isSubmitting: boolean;
  formatDateForInput: (date: Date) => string;
  onPickPlace: (place: {
    description: string;
    lat: number;
    lng: number;
  }) => void;
  onDropPlace: (place: {
    description: string;
    lat: number;
    lng: number;
  }) => void;
}

const TransportDetailsCard: React.FC<Props> = ({
  formData,
  handleInputChange,
  isSubmitting,
  formatDateForInput,
  onPickPlace,
  onDropPlace,
}) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Transport Details
            </h2>
            <p className="text-sm text-gray-500">
              Configure pickup, drop-off, and schedule
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <label
            htmlFor="pickUpLocation"
            className="block text-sm font-medium text-gray-700 mb-3"
          >
            Pick-up Location <span className="text-red-500">*</span>
          </label>
          <div className="space-y-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <PlaceAutocomplete
                id="pickUpLocation"
                placeholder="Enter complete pick-up address"
                value={formData.pickUpLocation}
                onSelect={(place) => onPickPlace(place)}
                disabled={isSubmitting}
              />
            </div>

            {/* Hidden latitude/longitude fields are sent behind the scenes */}
            <input
              type="hidden"
              name="pickUpLatitude"
              value={formData.pickUpLatitude}
            />
            <input
              type="hidden"
              name="pickUpLongitude"
              value={formData.pickUpLongitude}
            />

            {formData.pickUpLatitude && formData.pickUpLongitude ? (
              <p className="text-xs text-gray-500">
                Coordinates: {Number(formData.pickUpLatitude).toFixed(6)},{" "}
                {Number(formData.pickUpLongitude).toFixed(6)}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="dropOffLocation"
            className="block text-sm font-medium text-gray-700 mb-3"
          >
            Drop-off Location <span className="text-red-500">*</span>
          </label>
          <div className="space-y-4">
            <div className="relative">
              <Home className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <PlaceAutocomplete
                id="dropOffLocation"
                placeholder="Enter complete drop-off address"
                value={formData.dropOffLocation}
                onSelect={(place) => onDropPlace(place)}
                disabled={isSubmitting}
              />
            </div>

            {/* Hidden drop-off lat/lng sent behind the scenes */}
            <input
              type="hidden"
              name="dropOffLatitude"
              value={formData.dropOffLatitude}
            />
            <input
              type="hidden"
              name="dropOffLongitude"
              value={formData.dropOffLongitude}
            />

            {formData.dropOffLatitude && formData.dropOffLongitude ? (
              <p className="text-xs text-gray-500">
                Coordinates: {Number(formData.dropOffLatitude).toFixed(6)},{" "}
                {Number(formData.dropOffLongitude).toFixed(6)}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="transPortDate"
            className="block text-sm font-medium text-gray-700 mb-3"
          >
            Transport Date &amp; Time <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <input
              id="transPortDate"
              type="datetime-local"
              name="transPortDate"
              value={formData.transPortDate}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
              min={formatDateForInput(new Date())}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Select date and time for transport.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TransportDetailsCard;

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { User, AlertCircle } from "lucide-react";
import type { Animal } from "@/redux/types/selActiveTableTypes";

interface Props {
  animals: Animal[];
  formData: any;
  handleInputChange: (e: React.ChangeEvent<any>) => void;
  selectedAnimal: Animal | null;
  availableBondedAnimals: Animal[];
  selectedBondedAnimal: Animal | null;
  isSubmitting: boolean;
  getAnimalStatusColor: (status: string) => string;
}

const AnimalInfoCard: React.FC<Props> = ({
  animals,
  formData,
  handleInputChange,
  selectedAnimal,
  availableBondedAnimals,
  selectedBondedAnimal,
  isSubmitting,
  getAnimalStatusColor,
}) => {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Animal Information
            </h2>
            <p className="text-sm text-gray-500">
              Select animal and configure transport settings
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <label
            htmlFor="animalId"
            className="block text-sm font-medium text-gray-700 mb-3"
          >
            Select Animal <span className="text-red-500">*</span>
          </label>
          <select
            id="animalId"
            name="animalId"
            value={formData.animalId}
            onChange={handleInputChange}
            required
            disabled={isSubmitting}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white disabled:opacity-50"
          >
            <option value="">Choose an animal...</option>
            {animals.map((animal) => (
              <option key={animal.id} value={animal.id}>
                {animal.name} - {animal.breed} ({animal.species})
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-2">
            {animals.filter((a) => a.status === "AT_SHELTER").length} animals
            available for transport
          </p>
        </div>

        {selectedAnimal && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-5">
            <div className="flex items-start gap-4">
              {selectedAnimal.imageUrl ? (
                <img
                  src={selectedAnimal.imageUrl}
                  alt={selectedAnimal.name}
                  className="w-20 h-20 rounded-lg object-cover border-2 border-white shadow-sm"
                />
              ) : (
                <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {selectedAnimal.name.charAt(0)}
                  </span>
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {selectedAnimal.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {selectedAnimal.breed} • {selectedAnimal.species}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full border ${getAnimalStatusColor(
                        selectedAnimal.status
                      )}`}
                    >
                      {selectedAnimal.status.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {selectedAnimal.age && (
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <p className="text-xs font-medium text-gray-500">Age</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedAnimal.age} years
                      </p>
                    </div>
                  )}
                  {selectedAnimal.weight && (
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <p className="text-xs font-medium text-gray-500">
                        Weight
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedAnimal.weight} lbs
                      </p>
                    </div>
                  )}
                  <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <p className="text-xs font-medium text-gray-500">Gender</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedAnimal.gender}
                    </p>
                  </div>
                  {selectedAnimal.color && (
                    <div className="bg-white p-3 rounded-lg border border-gray-200">
                      <p className="text-xs font-medium text-gray-500">Color</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedAnimal.color}
                      </p>
                    </div>
                  )}
                </div>

                {selectedAnimal.specialNeeds && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-xs font-semibold text-yellow-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" /> Special Needs
                    </p>
                    <p className="text-sm text-yellow-700 mt-1">
                      {selectedAnimal.specialNeeds}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isBondedPair"
                name="isBondedPair"
                checked={formData.isBondedPair}
                onChange={handleInputChange}
                disabled={isSubmitting || !formData.animalId}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 disabled:opacity-50"
              />
              <div>
                <label
                  htmlFor="isBondedPair"
                  className="text-sm font-semibold text-gray-900 cursor-pointer"
                >
                  Bonded Pair Transport
                </label>
                <p className="text-xs text-gray-500 mt-0.5">
                  Transport this animal with a companion
                </p>
              </div>
            </div>
            <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">
              Optional
            </span>
          </div>

          {formData.isBondedPair && (
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-purple-900">
                    Select Bonded Companion
                  </h3>
                  <p className="text-xs text-purple-700">
                    Choose an animal to travel with {selectedAnimal?.name}
                  </p>
                </div>
                <span className="text-xs text-purple-600 px-2 py-1 bg-purple-100 rounded">
                  Required for bonded pairs
                </span>
              </div>

              {availableBondedAnimals.length > 0 ? (
                <>
                  <select
                    name="bondedPairId"
                    value={formData.bondedPairId || ""}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">Select bonded animal...</option>
                    {availableBondedAnimals.map((animal) => (
                      <option key={animal.id} value={animal.id}>
                        {animal.name} - {animal.breed} ({animal.species})
                      </option>
                    ))}
                  </select>

                  {selectedBondedAnimal && (
                    <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-300 rounded-lg">
                      <p className="text-sm font-semibold text-purple-800">
                        ✅ Bonded Pair Selected
                      </p>
                      <p className="text-sm text-purple-700 mt-1">
                        {selectedAnimal?.name} will travel with{" "}
                        {selectedBondedAnimal.name}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">
                    No other animals available for bonded pair transport
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AnimalInfoCard;
